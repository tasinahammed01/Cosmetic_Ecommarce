export type BangladeshDistrict = { name: string; areas: readonly string[] };
export type BangladeshDivision = { name: string; districts: readonly BangladeshDistrict[] };

const district = (name: string, areas: readonly string[] = [`${name} Sadar`]): BangladeshDistrict => ({ name, areas });

// District coverage is complete for the current mock phase. Area coverage is intentionally limited
// to common destinations and is structured for later replacement by an authoritative data source.
export const BANGLADESH_LOCATIONS: readonly BangladeshDivision[] = [
  { name: "Dhaka", districts: [
    district("Dhaka", ["Dhanmondi", "Gulshan", "Mirpur", "Mohammadpur", "Motijheel", "Uttara", "Badda", "Banani", "Old Dhaka"]),
    district("Faridpur"), district("Gazipur", ["Gazipur Sadar", "Tongi", "Kaliakair", "Sreepur"]), district("Gopalganj"),
    district("Kishoreganj"), district("Madaripur"), district("Manikganj"), district("Munshiganj"), district("Narayanganj", ["Narayanganj Sadar", "Rupganj", "Sonargaon"]),
    district("Narsingdi"), district("Rajbari"), district("Shariatpur"), district("Tangail"),
  ] },
  { name: "Chattogram", districts: [
    district("Bandarban"), district("Brahmanbaria"), district("Chandpur"), district("Chattogram", ["Chattogram Sadar", "Agrabad", "Halishahar", "Pahartali", "Panchlaish"]),
    district("Cumilla", ["Cumilla Sadar", "Daudkandi", "Chandina"]), district("Cox's Bazar", ["Cox's Bazar Sadar", "Teknaf", "Ukhiya"]),
    district("Feni"), district("Khagrachhari"), district("Lakshmipur"), district("Noakhali"), district("Rangamati"),
  ] },
  { name: "Rajshahi", districts: [
    district("Bogura", ["Bogura Sadar", "Sherpur", "Shajahanpur"]), district("Joypurhat"), district("Naogaon"), district("Natore"),
    district("Chapainawabganj"), district("Pabna"), district("Rajshahi", ["Rajshahi Sadar", "Boalia", "Motihar"]), district("Sirajganj"),
  ] },
  { name: "Khulna", districts: [
    district("Bagerhat"), district("Chuadanga"), district("Jashore", ["Jashore Sadar", "Abhaynagar", "Jhikargacha"]), district("Jhenaidah"),
    district("Khulna", ["Khulna Sadar", "Khalishpur", "Sonadanga"]), district("Kushtia"), district("Magura"), district("Meherpur"), district("Narail"), district("Satkhira"),
  ] },
  { name: "Barishal", districts: [
    district("Barguna"), district("Barishal", ["Barishal Sadar", "Bakerganj", "Gournadi"]), district("Bhola"), district("Jhalokati"), district("Patuakhali"), district("Pirojpur"),
  ] },
  { name: "Sylhet", districts: [
    district("Habiganj"), district("Moulvibazar", ["Moulvibazar Sadar", "Sreemangal", "Kamalganj"]), district("Sunamganj"),
    district("Sylhet", ["Sylhet Sadar", "Beanibazar", "Golapganj"]),
  ] },
  { name: "Rangpur", districts: [
    district("Dinajpur"), district("Gaibandha"), district("Kurigram"), district("Lalmonirhat"), district("Nilphamari"), district("Panchagarh"),
    district("Rangpur", ["Rangpur Sadar", "Badarganj", "Mithapukur"]), district("Thakurgaon"),
  ] },
  { name: "Mymensingh", districts: [
    district("Jamalpur"), district("Mymensingh", ["Mymensingh Sadar", "Trishal", "Bhaluka"]), district("Netrokona"), district("Sherpur"),
  ] },
] as const;

export const getDivision = (name: string) => BANGLADESH_LOCATIONS.find((division) => division.name === name);
export const getDistrict = (divisionName: string, districtName: string) => getDivision(divisionName)?.districts.find((item) => item.name === districtName);
