// storage.js — Audrey (issue #2) · checked by Amine
// The ONLY file that reads and writes localStorage (README, section 5.2).
import {SEED_BOOKINGS, SEED_TRIPS} from '@/data/seed.js'
import {generateId} from '@/utils/generateId.js'

//------- Shared values (README, section 5.1)
export const STORAGE_KEYS = { TRIPS: 'ta_trips', BOOKINGS: 'ta_bookings', SESSION: 'ta_session' }
export const CATEGORIES = ['beach', 'city', 'mountain', 'adventure', 'culture']
export const BOOKING_STATUS = { PENDING: 'pending', CONFIRMED: 'confirmed', CANCELLED: 'cancelled' }
export const ADMIN_CREDENTIALS = { username: 'admin', password: 'admin123' } // demo only

//-------Internal tools, just use by this file

//Read a list from the LocalStorage of our browser, and make the translation between it and the app
//txt -> list
function readList(key){
  try{
    const text = localStorage.getItem(key)
    return text ? JSON.parse(text) : []
  } catch {
    return [] //in the case someone modify the key by hand. the code will not crash
  }
}

// list -> txt
function writeList(key,list){
  localStorage.setItem(key, JSON.stringify(list))
}

// at the first visit the LocalStrorage is emplty, so we fill it up with the samples in seed.js
function initData(){
  if (localStorage.getItem(STORAGE_KEYS.TRIPS) == null) writeList(STORAGE_KEYS.TRIPS, SEED_TRIPS)
  if (localStorage.getItem(STORAGE_KEYS.BOOKINGS) === null) writeList(STORAGE_KEYS.BOOKINGS, SEED_BOOKINGS)
}

initData()

//Trips management
export function getTrips(){
  return readList(STORAGE_KEYS.TRIPS)
}

export function getTripById(id) {
  return getTrips().find((trip) => trip.id = id) || null
}

// Adds the trip, or replaces it if a trip with the same id already exists.(CRUD)
export function saveTrip(trip) {
  const trips = getTrips()
  const index = trips.findIndex((t) => t.id === trip.id)
  if (index === -1) {
    trips.push({ ...trip, id: trip.id || generateId('trip') }) // new trip
  } else {
    trips[index] = trip // existing trip: replace it
  }
  writeList(STORAGE_KEYS.TRIPS, trips)
}

export function deleteTrip(id) {
  const trips = getTrips().filter((trip) => trip.id !== id)
  writeList(STORAGE_KEYS.TRIPS, trips)
}

//Booking management

export function getBookings() {
  return readList(STORAGE_KEYS.BOOKINGS)
}

export function getBookingsByEmail(email) {
  const wanted = email.trim().toLowerCase()
  return getBookings().filter((booking) => booking.email.toLowerCase() === wanted)
}

// Saves a new booking and lowers the places left. Returns the booking, or null if not possible.
export function addBooking(booking) {
  const trip = getTripById(booking.tripId)
  if (!trip || trip.placesAvailable < booking.travellers) return null

  const newBooking = {
    ...booking,
    id: generateId('booking'),
    bookingDate: new Date().toISOString().slice(0, 10), // today, as "YYYY-MM-DD"
    status: BOOKING_STATUS.PENDING,
  }
  writeList(STORAGE_KEYS.BOOKINGS, [...getBookings(), newBooking])
  saveTrip({ ...trip, placesAvailable: trip.placesAvailable - booking.travellers })
  return newBooking
}

// Confirms or cancels a booking. Cancelling gives the places back to the trip.
export function updateBookingStatus(id, status) {
  const bookings = getBookings()
  const booking = bookings.find((b) => b.id === id)
  if (!booking) return

  const isNewCancel = status === BOOKING_STATUS.CANCELLED && booking.status !== BOOKING_STATUS.CANCELLED
  booking.status = status
  writeList(STORAGE_KEYS.BOOKINGS, bookings)

  if (isNewCancel) {
    const trip = getTripById(booking.tripId)
    if (trip) saveTrip({ ...trip, placesAvailable: trip.placesAvailable + booking.travellers })
  }
}


//Admin Session (just for the demo)
export function loginAdmin(username, password) {
  const isValid = username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password
  if (isValid) localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify({ username }))
  return isValid
}

export function logoutAdmin() {
  localStorage.removeItem(STORAGE_KEYS.SESSION)
}

export function isAdminLoggedIn() {
  return localStorage.getItem(STORAGE_KEYS.SESSION) !== null
}


// Puts the sample trips and bookings back .
export function resetData() {
  writeList(STORAGE_KEYS.TRIPS, SEED_TRIPS)
  writeList(STORAGE_KEYS.BOOKINGS, SEED_BOOKINGS)
}
