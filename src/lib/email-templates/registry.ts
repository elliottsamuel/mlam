import { template as practiceWelcome } from './practice-welcome'
import { template as callPrepReminder } from './call-prep-reminder'
import { template as liveWelcome } from './live-welcome'
import { template as daaEnrollmentDetails } from './daa-enrollment-details'
import { template as ownerAlert } from './owner-alert'
import { template as replayNoteCopy } from './replay-note-copy'
import { template as replayNoteOwner } from './replay-note-owner'
import { template as ownerDailyDigest } from './owner-daily-digest'
import { template as teamInquiry } from './team-inquiry'
import { template as freeLessonWelcome } from './free-lesson-welcome'
import type { ComponentType } from 'react'

export interface TemplateEntry {
  component: ComponentType<any>
  subject: string | ((data: Record<string, any>) => string)
  displayName?: string
  previewData?: Record<string, any>
  /** Fixed recipient — overrides caller-provided recipientEmail when set. */
  to?: string
}

/**
 * Template registry — maps template names to their React Email components.
 * Import and register new templates here after creating them in this directory.
 *
 * Example:
 *   import { template as welcomeTemplate } from './welcome'
 *   // then add to TEMPLATES: 'welcome': welcomeTemplate
 */
export const TEMPLATES: Record<string, TemplateEntry> = {
  'owner-daily-digest': ownerDailyDigest,
  'replay-note-copy': replayNoteCopy,
  'replay-note-owner': replayNoteOwner,
  'practice-welcome': practiceWelcome,
  'call-prep-reminder': callPrepReminder,
  'live-welcome': liveWelcome,
  'daa-enrollment-details': daaEnrollmentDetails,
  'owner-alert': ownerAlert,
  'team-inquiry': teamInquiry,
  'free-lesson-welcome': freeLessonWelcome,
  // Add templates here as they are created, e.g.:
  // 'welcome': welcomeTemplate,
}
