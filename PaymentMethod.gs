function seedPaymentMethods(){const s=sheet_("PAYMENT_METHODS");if(s.getLastRow()>1)return;[["Cash",1],["Bank Transfer",2],["Online Transfer",3],["Credit Card",4],["TNG",5],["Others",99]].forEach(r=>s.appendRow(r));}
function getPaymentMethods(){return readRows_("PAYMENT_METHODS").sort((a,b)=>Number(a.SORT_ORDER||999)-Number(b.SORT_ORDER||999)).map(r=>r.PAYMENT_METHOD).filter(Boolean);}
