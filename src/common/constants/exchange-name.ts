export type TExchangeName =
  | 'user_credit'
  | 'credit_user'
  | 'payment_user'
  | 'user_payment';

export const rmqExchange: { [key: string]: TExchangeName } = {
  credit_user: 'credit_user',
  CREDIT_USER: 'credit_user',
  user_credit: 'user_credit',
  USER_CREDIT: 'user_credit',
  payment_user: 'payment_user',
  PAYMENT_USER: 'payment_user',
  user_payment: 'user_payment',
  USER_PAYMENT: 'user_payment',
};
