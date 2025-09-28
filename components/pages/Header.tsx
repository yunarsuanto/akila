import ArrowLeftIcon from '@/assets/icons/ArrowLeftIcon';
import DiamondIcon from '@/assets/icons/DiamondIcon';
import ProfileIcon from '@/assets/icons/ProfileIcon';
import TrophyIcon from '@/assets/icons/TrophyIcon';
import { GlobalStyles, GlobalStylesValue } from '@/styles/global';
import { useRouter, useSegments } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export default function Header() {
    const segments = useSegments();
    const currentRoute = segments[segments.length - 1];
    const router = useRouter();
    return (
        <View style={GlobalStyles.header}>
            <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>
                <View style={{backgroundColor: 'white', height: 48, width: 48, marginLeft: 30, alignItems: 'center', justifyContent: 'center', borderRadius: 100, borderWidth: 2, borderColor: GlobalStylesValue.colorGrayTheme}}>
                    {currentRoute === '(tabs)' ? (
                        <ProfileIcon width={GlobalStylesValue.sizeIconMedium} height={GlobalStylesValue.sizeIconMedium} color={GlobalStylesValue.colorInactiveMenu} />
                    ) : (
                        currentRoute === 'profileBiodata' || currentRoute === 'profileContact' || currentRoute === 'profileSchool' || currentRoute === 'profileChangePassword' ? (
                            <TouchableOpacity
                                style={{}}
                                onPress={() => {
                                router.push('/(tabs)/profileSetting')
                                }}
                            >
                                <ArrowLeftIcon width={GlobalStylesValue.sizeIconMedium} height={GlobalStylesValue.sizeIconMedium} color={GlobalStylesValue.colorInactiveMenu} />
                            </TouchableOpacity>
                        ) : (
                            currentRoute === 'profileSetting' || currentRoute == 'profileSickForm' || currentRoute == 'profileLeaveForm' ? (
                                <TouchableOpacity
                                    style={{}}
                                    onPress={() => {
                                    router.push('/(tabs)/profile')
                                    }}
                                >
                                    <ArrowLeftIcon width={GlobalStylesValue.sizeIconMedium} height={GlobalStylesValue.sizeIconMedium} color={GlobalStylesValue.colorInactiveMenu} />
                                </TouchableOpacity>
                            ) : (
                                <TouchableOpacity
                                    style={{}}
                                    onPress={() => {
                                    router.push('/(tabs)')
                                    }}
                                >
                                    <ArrowLeftIcon width={GlobalStylesValue.sizeIconMedium} height={GlobalStylesValue.sizeIconMedium} color={GlobalStylesValue.colorInactiveMenu} />
                                </TouchableOpacity>
                            )
                        )
                    )}
                </View>
                <View style={{backgroundColor: 'white', height: 48, width: 154, marginRight: 30, alignItems: 'center', justifyContent: 'center', borderRadius: 100, borderWidth: 2, borderColor: GlobalStylesValue.colorGrayTheme, flexDirection: 'row', gap: 5}}>
                    <TrophyIcon width={GlobalStylesValue.sizeIconMedium} height={GlobalStylesValue.sizeIconMedium} color='#FFBC4C' style={{}} />
                    <Text style={{fontSize: 16, lineHeight: 16, color: GlobalStylesValue.colorInactiveMenu, fontFamily: 'Poppins-Bold'}}>100</Text>
                    <DiamondIcon width={GlobalStylesValue.sizeIconMedium} height={GlobalStylesValue.sizeIconMedium} color='#FFBC4C' style={{}} />
                    <Text style={{fontSize: 16, lineHeight: 16, color: GlobalStylesValue.colorInactiveMenu, fontFamily: 'Poppins-Bold'}}>1400</Text>
                </View>
            </View>
        </View>
    );
}
