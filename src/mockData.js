export const UGX = (n) => 'UGX ' + Number(n).toLocaleString()

export const categories = [
  { id: 1, name: 'Brakes' },
  { id: 2, name: 'Engine Oils' },
  { id: 3, name: 'Batteries' },
  { id: 4, name: 'Filters' },
  { id: 5, name: 'Suspension' },
  { id: 6, name: 'Ignition' },
  { id: 7, name: 'Tyres' },
  { id: 8, name: 'Lighting' },
]

export const products = [
  {
    id: 1,
    name: 'Premium Brake Pads',
    category: 'Brakes',
    brand: 'Bosch',
    price: 180000,
    stock: 24,
    vendor: 'Kampala Auto Parts',
    vehicle_compatibility: 'Toyota Premio 2008-2015',
    status: 'LIVE',
    image: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Brake%20pad.jpg'
  },
  {
    id: 2,
    name: 'Engine Oil 5W-30 4L',
    category: 'Engine Oils',
    brand: 'Total',
    price: 95000,
    stock: 60,
    vendor: 'AutoZone UG',
    vehicle_compatibility: 'Most petrol engines',
    status: 'LIVE',
    image: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Motor%20oil%20bottles%20variousbrands.jpg'
  },
  {
    id: 3,
    name: 'Car Battery 70Ah',
    category: 'Batteries',
    brand: 'Exide',
    price: 420000,
    stock: 12,
    vendor: 'PowerCell Uganda',
    vehicle_compatibility: 'Toyota, Nissan, Honda',
    status: 'LIVE',
    image: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Photo-CarBattery-top.jpg'
  },
  {
    id: 4,
    name: 'Air Filter',
    category: 'Filters',
    brand: 'Mann',
    price: 35000,
    stock: 80,
    vendor: 'Kampala Auto Parts',
    vehicle_compatibility: 'Toyota Harrier',
    status: 'LIVE',
    image: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Air%20filter%20for%20Toyota%201KR-FE.jpg'
  },
  {
    id: 5,
    name: 'Shock Absorber Front',
    category: 'Suspension',
    brand: 'KYB',
    price: 260000,
    stock: 18,
    vendor: 'AutoZone UG',
    vehicle_compatibility: 'Toyota Wish 2009-2017',
    status: 'LIVE',
    image: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/GAZ%20M-21%20hydraulic%20lever%20arm%20shock%20absorber.jpg'
  },
  {
    id: 6,
    name: 'Spark Plugs (Set of 4)',
    category: 'Ignition',
    brand: 'NGK',
    price: 65000,
    stock: 100,
    vendor: 'PowerCell Uganda',
    vehicle_compatibility: 'Petrol engines',
    status: 'LIVE',
    image: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Historic%20spark%20plugs.jpg'
  },
  {
    id: 7,
    name: 'Tyres 195/65 R15',
    category: 'Tyres',
    brand: 'Yokohama',
    price: 320000,
    stock: 40,
    vendor: 'Tyre Hub UG',
    vehicle_compatibility: 'Toyota Premio, Allion',
    status: 'LIVE',
    image: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Assorted%20stacked%20automotive%20tires.jpg'
  },
  {
    id: 8,
    name: 'LED Headlights',
    category: 'Lighting',
    brand: 'Philips',
    price: 145000,
    stock: 30,
    vendor: 'AutoZone UG',
    vehicle_compatibility: 'Universal H4',
    status: 'LIVE',
    image: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/2014%20Toyota%20Corolla%20LED%20Headlight.jpg'
  },
]

export const sampleOrders = [
  { id: 'ORD-1001', date: '2025-04-22', total: 275000, status: 'DELIVERED', payment_status:'PAID', items: [{ name:'Premium Brake Pads', qty:1, price:180000 },{ name:'Air Filter', qty:1, price:35000 }] },
  { id: 'ORD-1002', date: '2025-05-01', total: 420000, status: 'SHIPPED', payment_status:'PAID', items: [{ name:'Car Battery 70Ah', qty:1, price:420000 }] },
  { id: 'ORD-1003', date: '2025-05-05', total: 95000, status: 'PLACED', payment_status:'PENDING', items: [{ name:'Engine Oil 5W-30 4L', qty:1, price:95000 }] },
]

export const pendingVendorsMock = [
  { id: 1, business_name: 'NewParts Uganda', phone: '+256 700 111 222', kyc_status: 'PENDING' },
  { id: 2, business_name: 'CityAuto Ltd', phone: '+256 700 333 444', kyc_status: 'PENDING' },
]

export const pendingProductsMock = products.slice(0,3).map(p => ({...p, status: 'PENDING'}))

export const refundRequestsMock = [
  { id:1, order_id:'ORD-1001', customer:'John D.', reason:'Wrong item', status:'PENDING' },
]

export const tradeListingsMock = [
  { id:1, title:'Used Engine Block – Toyota 1NZ', seller:'AutoZone UG', price:1800000, status:'OPEN' },
  { id:2, title:'Refurbished Gearbox – Premio', seller:'Kampala Auto Parts', price:2400000, status:'PENDING' },
]
