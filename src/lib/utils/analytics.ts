/**
 * Analytics Tracking Utility
 * Self-hosted analytics for tracking visitor behavior
 */

const ANALYTICS_API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';
const SESSION_ID_KEY = 'blj_visitor_session_id';

/**
 * Generate a unique session ID
 */
function generateSessionId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;
}

/**
 * Get or create session ID
 */
export function getSessionId(): string {
  if (typeof window === 'undefined') return '';
  
  let sessionId = localStorage.getItem(SESSION_ID_KEY);
  
  if (!sessionId) {
    sessionId = generateSessionId();
    localStorage.setItem(SESSION_ID_KEY, sessionId);
  }
  
  return sessionId;
}

/**
 * Track analytics event
 */
export async function trackEvent(
  eventType: 'page_view' | 'form_submit' | 'button_click' | 'reservation' | 'message',
  eventName?: string,
  metadata?: Record<string, any>
): Promise<void> {
  if (typeof window === 'undefined') return;
  
  const sessionId = getSessionId();
  
  try {
    await fetch(`${ANALYTICS_API_URL}/analytics/track`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        event_type: eventType,
        event_name: eventName || eventType,
        page_url: window.location.href,
        session_id: sessionId,
        metadata: metadata || {},
      }),
    });
  } catch (error) {
    // Silently fail - don't disrupt user experience
    console.debug('Analytics tracking failed:', error);
  }
}

/**
 * Track page view
 */
export function trackPageView(pageName?: string): void {
  trackEvent('page_view', pageName || document.title);
}

/**
 * Track form submission
 */
export function trackFormSubmit(formName: string, metadata?: Record<string, any>): void {
  trackEvent('form_submit', formName, metadata);
}

/**
 * Track button click
 */
export function trackButtonClick(buttonName: string, metadata?: Record<string, any>): void {
  trackEvent('button_click', buttonName, metadata);
}

/**
 * Track reservation submission
 */
export function trackReservation(metadata?: Record<string, any>): void {
  trackEvent('reservation', 'reservation_submitted', metadata);
}

/**
 * Track message submission
 */
export function trackMessage(metadata?: Record<string, any>): void {
  trackEvent('message', 'message_submitted', metadata);
}
