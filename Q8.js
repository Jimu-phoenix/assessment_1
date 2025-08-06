const calculateDiscount = (price, customerType, isHoliday) => {
    let finalPrice = 0
    if(price < 5000){
        finalPrice = price
    }
    else{
        switch (customerType){
            case 'Regular':
                finalPrice = price - (0.05 * price);
                break;
            case 'Member':
                finalPrice = price - (0.10 * price);
                break;
            case 'VIP':
                finalPrice = isHoliday ? price - (0.25 * price) : price - (0.2 * price);
                break;
        }
    }
    return finalPrice;
}

