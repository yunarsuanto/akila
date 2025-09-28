import CameraIcon from '@/assets/icons/CameraIcon';
import HomeIcon from '@/assets/icons/HomeIcon';
import ProfileIcon from '@/assets/icons/ProfileIcon';
import ReportIcon from '@/assets/icons/ReportIcon';
import TrophyIcon from '@/assets/icons/TrophyIcon';
import { GlobalStyles, GlobalStylesValue } from '@/styles/global';
import { useRouter, useSegments } from 'expo-router';
import { TouchableOpacity, View } from 'react-native';

export default function FooterNav() {
  const router = useRouter();
  const segments = useSegments();

  const currentRoute = segments[segments.length - 1];

  return (
    <View style={GlobalStyles.footer}>
      <TouchableOpacity
        style={GlobalStyles.navItem}
        onPress={() => router.push('/(tabs)')}
      >
        <HomeIcon width={GlobalStylesValue.sizeIconMedium} height={GlobalStylesValue.sizeIconMedium} color={currentRoute === '(tabs)' ? GlobalStylesValue.colorActiveMenu : GlobalStylesValue.colorInactiveMenu} />
      </TouchableOpacity>
      <TouchableOpacity
        style={GlobalStyles.navItem}
        onPress={() => router.push('/(tabs)/leaderboard')}
      >
        <TrophyIcon width={GlobalStylesValue.sizeIconMedium} height={GlobalStylesValue.sizeIconMedium} color={currentRoute === 'leaderboard' ? GlobalStylesValue.colorActiveMenu : GlobalStylesValue.colorInactiveMenu} />
      </TouchableOpacity>
      <TouchableOpacity
        style={GlobalStyles.navItem}
        onPress={() => router.push('/(tabs)/camera')}
      >
        <CameraIcon width={GlobalStylesValue.sizeIconMedium} height={GlobalStylesValue.sizeIconMedium} color={currentRoute === 'camera' ? GlobalStylesValue.colorActiveMenu : GlobalStylesValue.colorInactiveMenu} />
      </TouchableOpacity>
      <TouchableOpacity
        style={GlobalStyles.navItem}
        onPress={() => router.push('/(tabs)/report')}
      >
        <ReportIcon width={GlobalStylesValue.sizeIconMedium} height={GlobalStylesValue.sizeIconMedium} color={currentRoute === 'report' ? GlobalStylesValue.colorActiveMenu : GlobalStylesValue.colorInactiveMenu} />
      </TouchableOpacity>
      <TouchableOpacity
        style={GlobalStyles.navItem}
        onPress={() => router.push('/(tabs)/profile')}
      >
        <ProfileIcon width={GlobalStylesValue.sizeIconMedium} height={GlobalStylesValue.sizeIconMedium} color={currentRoute === 'profile' ? GlobalStylesValue.colorActiveMenu : GlobalStylesValue.colorInactiveMenu} />
      </TouchableOpacity>
    </View>
  );
}
