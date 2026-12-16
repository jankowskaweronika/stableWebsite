import type { CollectionEntry } from 'astro:content';

export function getVoucherOffer(voucher: CollectionEntry<'vouchers'>['data']) {
  if (voucher.promo) {
    return {
      price: voucher.promo.price,
      paymentLink: voucher.promo.paymentLink,
      priceLabel: undefined,
      promo: { regularPrice: voucher.price, label: voucher.promo.label },
    };
  }

  return {
    price: voucher.price,
    paymentLink: voucher.paymentLink,
    priceLabel: voucher.priceLabel,
    promo: undefined,
  };
}
