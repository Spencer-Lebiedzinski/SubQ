import * as Notifications from 'expo-notifications';
import { Protocol } from '../lib/types';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function requestNotificationPermissions(): Promise<boolean> {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

export async function scheduleDoseReminder(protocol: Protocol) {
  const [hours, minutes] = protocol.time_of_day.split(':').map(Number);

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Time for your dose! 💉',
      body: `${protocol.name} — ${protocol.dose_mcg}mcg`,
      data: { protocolId: protocol.id },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: hours,
      minute: minutes,
    },
  });
}

export async function cancelAllReminders() {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
