// بيانات تجريبية (عينة) - بتتستخدم لحد ما بيانات الأماكن الحقيقية تتربط.
// الشكل: { name, cost (متوسط ما يدفعه الفرد بالجنيه), lat, lng, q (اسم للبحث في Google Maps) }
const s = (name, cost, lat, lng, q) => ({ name, cost, lat, lng, q });

export const sampleSpots = {
  breakfast: [
    s("Fava beans cart", 10, 31.2007, 29.9071, "فول محطة الرمل الإسكندرية"),
    s("Gad · ful & falafel", 25, 31.2007, 29.9071, "Gad Raml Station Alexandria"),
    s("Athineos café", 110, 31.2063, 29.9099, "Athineos Cafe Alexandria"),
    s("Scala Kitchen Café", 260, 31.24, 29.964, "Scala Kitchen Cafe Gleem Bay Alexandria"),
  ],
  visit: [
    s("Corniche walk", 0, 31.205, 29.915, "Alexandria Corniche"),
    s("Montaza Gardens", 30, 31.287, 30.0158, "Montaza Gardens Alexandria"),
    s("Qaitbay Citadel", 60, 31.2138, 29.8856, "Qaitbay Citadel Alexandria"),
    s("Bibliotheca Alexandrina", 70, 31.2089, 29.9092, "Bibliotheca Alexandrina"),
    s("Greco-Roman Museum", 120, 31.1999, 29.9058, "Greco-Roman Museum Alexandria"),
  ],
  sea: [
    s("Stanley Bridge stroll", 0, 31.2336, 29.9475, "Stanley Bridge Alexandria"),
    s("Eastern Harbour sunset", 90, 31.2095, 29.895, "Eastern Harbour Alexandria"),
    s("Boat ride near Qaitbay", 150, 31.2125, 29.8885, "Qaitbay Citadel Alexandria boat ride"),
  ],
  lunch: [
    s("Halabessa on the Corniche", 10, 31.205, 29.915, "Alexandria Corniche"),
    s("Taamiya sandwich", 15, 31.2007, 29.9071, "طعمية محطة الرمل الإسكندرية"),
    s("Falafelaya", 40, 31.2105, 29.8925, "Falafelaya Alexandria"),
    s("Kebdet El Fallah", 60, 31.2012, 29.9031, "Kebdet El Fallah Raml Station Alexandria"),
    s("Abou Ashraf seafood", 350, 31.2095, 29.89, "Abou Ashraf Fish Alexandria"),
    s("Kadoura seafood", 600, 31.2108, 29.8872, "Kadoura Seafood Alexandria"),
  ],
  dessert: [
    s("Tea by the sea", 10, 31.205, 29.915, "Alexandria Corniche"),
    s("Rice pudding", 25, 31.2002, 29.9048, "رز بلبن محطة الرمل الإسكندرية"),
    s("Corniche ice cream", 40, 31.203, 29.912, "ice cream Corniche Alexandria"),
    s("Délices patisserie", 120, 31.2022, 29.9068, "Delices Alexandria Saad Zaghloul"),
  ],
};
