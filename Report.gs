function getDailyRunSheet(dateText){dateText=dateText||today_();return getBookings({}).filter(b=>String(b.departureDate).substring(0,10)===dateText);}
