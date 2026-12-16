import { getAnalytics, isSupported, logEvent } from 'firebase/analytics'
import { app } from './firebase'

let analytics = null
if (app) {
  isSupported().then((ok) => {
    if (ok) analytics = getAnalytics(app)
  })
}

// Chỉ gửi con số và mã phân loại, không gửi tên công việc
export function track(name, params) {
  if (analytics) logEvent(analytics, name, params)
}
