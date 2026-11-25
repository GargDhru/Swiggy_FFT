import { DEMO_RESTAURANTS } from '../data/mockData';
import type { MenuItem, Restaurant } from '../types';

export interface BuddyRecommendation {
  restaurant: Restaurant;
  item: MenuItem;
  reason: string;
}

export interface BuddyResponse {
  reply: string;
  recommendations: BuddyRecommendation[];
  detectedCriteria: string[];
}

export function generateFoodBuddyReply(prompt: string): BuddyResponse {
  const lower = prompt.toLowerCase();
  const criteria: string[] = [];

  // Extract budget like "150", "₹99", "under 100"
  const budgetMatch = lower.match(/(?:₹|rs\.?|under|have|budget)?\s*(\d{2,4})/);
  const maxBudget = budgetMatch ? parseInt(budgetMatch[1], 10) : null;
  if (maxBudget) criteria.push(`Budget ≤ ₹${maxBudget}`);

  const wantsVeg = /\b(veg|vegetarian|paneer|thali|dosa)\b/.test(lower) && !/\bnon[-\s]?veg\b/.test(lower);
  if (wantsVeg) criteria.push('Vegetarian');

  const wantsLateNight = /\b(late|night|study|midnight|hostel|exam)\b/.test(lower);
  if (wantsLateNight) criteria.push('Late-Night Study Friendly');

  const wantsGroup = /\b(group|friends|five|5|4|four|squad|party|share|sharing)\b/.test(lower);
  if (wantsGroup) criteria.push('Group Value');

  const wantsBestValue = /\b(value|cheap|affordable|best|saver|99)\b/.test(lower);
  if (wantsBestValue) criteria.push('Best Value');

  // Flatten all menu items with their parent restaurant
  const allEntries: { restaurant: Restaurant; item: MenuItem }[] = [];
  for (const restaurant of DEMO_RESTAURANTS) {
    for (const item of restaurant.menu) {
      allEntries.push({ restaurant, item });
    }
  }

  let filtered = allEntries.filter(({ item }) => {
    if (wantsVeg && !item.isVeg) return false;
    if (maxBudget && !wantsGroup && item.price > maxBudget) return false;
    if (wantsLateNight && !item.isLateNight) return false;
    return true;
  });

  // Fallback if overly constrained
  if (filtered.length === 0) {
    filtered = allEntries.filter(({ item }) => (wantsVeg ? item.isVeg : true));
  }

  // Score and sort
  filtered.sort((a, b) => {
    let scoreA = a.restaurant.rating * 10;
    let scoreB = b.restaurant.rating * 10;
    if (a.item.isBestSeller) scoreA += 8;
    if (b.item.isBestSeller) scoreB += 8;
    if (a.item.isUnder99) scoreA += 6;
    if (b.item.isUnder99) scoreB += 6;
    if (wantsBestValue) {
      scoreA += (200 - a.item.price) * 0.1;
      scoreB += (200 - b.item.price) * 0.1;
    }
    return scoreB - scoreA;
  });

  const topPicks = filtered.slice(0, 3);

  const recommendations: BuddyRecommendation[] = topPicks.map(({ restaurant, item }) => {
    const reasons: string[] = [];
    if (item.isUnder99) reasons.push('Under ₹99 student pick');
    if (item.isVeg && wantsVeg) reasons.push('100% vegetarian');
    if (item.isLateNight && wantsLateNight) reasons.push('quick prep for late-night study');
    if (restaurant.supportsCampusPickup) reasons.push(`${restaurant.pickupTimeMins}m campus pickup`);
    if (item.originalPrice && item.originalPrice > item.price) {
      reasons.push(`saves ₹${item.originalPrice - item.price}`);
    }

    return {
      restaurant,
      item,
      reason: reasons.length > 0 ? reasons.join(' • ') : `Rated ${restaurant.rating}★ by campus students`,
    };
  });

  let reply = '';
  if (wantsGroup) {
    reply =
      'For a group of friends, combining items into one Campus Circle order unlocks 20% off (up to ₹120) and zero delivery fee via Campus Pickup. Here are top crowd-pleasers from our demo menu:';
  } else if (maxBudget) {
    reply = `Here are the highest-rated campus meals within your ₹${maxBudget} budget from our sample menu:`;
  } else if (wantsLateNight) {
    reply = 'For a late-night study session, these quick-prep rolls, sandwiches, and bowls travel well to Hostel Block A or Library:';
  } else if (wantsVeg) {
    reply = 'Here are top-rated vegetarian student favourites available for Campus Pickup:';
  } else {
    reply = 'Here are the best-value campus meals right now based on student ratings and prep speed:';
  }

  return {
    reply,
    recommendations,
    detectedCriteria: criteria.length > 0 ? criteria : ['Top Campus Picks'],
  };
}
