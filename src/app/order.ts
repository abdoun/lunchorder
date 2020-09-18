export interface Order {
    orderid: number;
    date: Date;
    person: number;
    meal: number;
    mealsize: number;
    mealprice: number;
    mealdressing: string;
    paidmethod: number;
}