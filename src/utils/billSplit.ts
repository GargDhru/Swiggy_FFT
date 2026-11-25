import type { GroupBillSummary, GroupMember, GroupOrder, MemberBillBreakdown, SplitMode } from '../types';

/**
 * Calculates a fair, exact bill split across group members.
 * Guarantees that the sum of all `finalAmount` values equals `finalGroupTotal`
 * by assigning any integer rupee remainder to the host or first member.
 */
export function calculateGroupBill(
  group: Pick<GroupOrder, 'members' | 'deliveryFee' | 'packagingFee' | 'discountAmount' | 'splitMode'>,
  overrideMode?: SplitMode,
): GroupBillSummary {
  const mode = overrideMode ?? group.splitMode;
  const members = group.members;

  const memberSubtotals = members.map((m) =>
    m.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  );
  const groupSubtotal = memberSubtotals.reduce((sum, val) => sum + val, 0);

  const rawFees = group.deliveryFee + group.packagingFee;
  const totalFees = groupSubtotal === 0 ? 0 : rawFees;
  const totalDiscount = groupSubtotal === 0 ? 0 : Math.min(group.discountAmount, groupSubtotal);
  const finalGroupTotal = Math.max(0, groupSubtotal + totalFees - totalDiscount);

  if (members.length === 0) {
    return {
      groupSubtotal: 0,
      totalFees: 0,
      totalDiscount: 0,
      finalGroupTotal: 0,
      memberBreakdowns: [],
    };
  }

  const activeMembers = members.filter((m) =>
    mode === 'equal' ? true : m.items.length > 0,
  );
  const feeDivisor = Math.max(1, activeMembers.length);

  if (mode === 'equal') {
    const baseShare = Math.floor(finalGroupTotal / members.length);
    let remainder = finalGroupTotal - baseShare * members.length;

    const feeBase = Math.floor(totalFees / members.length);
    const discountBase = Math.floor(totalDiscount / members.length);

    const breakdowns: MemberBillBreakdown[] = members.map((member, idx) => {
      const extra = remainder > 0 ? 1 : 0;
      if (remainder > 0) remainder -= 1;

      return {
        memberId: member.id,
        memberName: member.name,
        initials: member.initials,
        color: member.color,
        isHost: member.isHost,
        itemsSubtotal: memberSubtotals[idx],
        sharedFees: feeBase,
        discountShare: discountBase,
        finalAmount: baseShare + extra,
        items: member.items,
      };
    });

    return {
      groupSubtotal,
      totalFees,
      totalDiscount,
      finalGroupTotal,
      memberBreakdowns: breakdowns,
    };
  }

  // 'by_items': each member pays their own items + proportional discount + equal share of fees
  const rawBreakdowns = members.map((member, idx) => {
    const sub = memberSubtotals[idx];
    const hasItems = member.items.length > 0;
    const feeShare = hasItems ? Math.round(totalFees / feeDivisor) : 0;
    const discountShare =
      groupSubtotal > 0 && hasItems ? Math.round((sub / groupSubtotal) * totalDiscount) : 0;
    const rawFinal = Math.max(0, sub + feeShare - discountShare);

    return {
      member,
      sub,
      feeShare,
      discountShare,
      rawFinal,
    };
  });

  // Reconcile rounding difference so sum(finalAmount) === finalGroupTotal
  const computedSum = rawBreakdowns.reduce((acc, r) => acc + r.rawFinal, 0);
  const diff = finalGroupTotal - computedSum;

  if (diff !== 0 && rawBreakdowns.length > 0) {
    const adjustIdx = rawBreakdowns.findIndex((r) => r.rawFinal > 0);
    const targetIdx = adjustIdx >= 0 ? adjustIdx : 0;
    rawBreakdowns[targetIdx].rawFinal = Math.max(0, rawBreakdowns[targetIdx].rawFinal + diff);
  }

  const breakdowns: MemberBillBreakdown[] = rawBreakdowns.map((r) => ({
    memberId: r.member.id,
    memberName: r.member.name,
    initials: r.member.initials,
    color: r.member.color,
    isHost: r.member.isHost,
    itemsSubtotal: r.sub,
    sharedFees: r.feeShare,
    discountShare: r.discountShare,
    finalAmount: r.rawFinal,
    items: r.member.items,
  }));

  return {
    groupSubtotal,
    totalFees,
    totalDiscount,
    finalGroupTotal,
    memberBreakdowns: breakdowns,
  };
}

export function getMemberCompletionCount(members: GroupMember[]): {
  completed: number;
  total: number;
} {
  return {
    completed: members.filter((m) => m.hasCompleted).length,
    total: members.length,
  };
}
