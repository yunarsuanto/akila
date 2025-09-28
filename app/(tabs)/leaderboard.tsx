import DiamondIcon from '@/assets/icons/DiamondIcon';
import CardListBadge from '@/components/ui/CardListBadge';
import ContentBackgroundImage from '@/components/ui/ContentBackgroundImage';
import ContentPageBottom from '@/components/ui/ContentPageBottom';
import ContentPageTop from '@/components/ui/ContentPageTop';
import HedearContent from '@/components/ui/HedearContent';
import { GlobalStylesValue } from '@/styles/global';
import React from 'react';
import { Image, Text, View } from 'react-native';
const BgLeaderboard = require('@/assets/images/bg-leaderboard.png');

interface UserData {
  number: number
  name: string
  image: string
  point: number
  isUp: boolean
}

export default function LeaderboardScreen() {
  const data:UserData[] = [
    {number: 4, name: 'Cecep Yunar', image: '', point: 1000, isUp: true},
    {number: 5, name: 'Wadidaw Sejati', image: '', point: 800, isUp: false},
    {number: 6, name: 'Asrama Putra', image: '', point: 600, isUp: true},
    {number: 7, name: 'Asrama Putri', image: '', point: 500, isUp: false},
    {number: 8, name: 'Asmara Kini', image: '', point: 200, isUp: true},
    {number: 9, name: 'Cinta Seputih Salju', image: '', point: 100, isUp: false},
    {number: 10, name: 'Tangkal Cereme', image: '', point: 50, isUp: false},
    {number: 11, name: 'Induk Ayam', image: '', point: 20, isUp: false},
  ]
  return (
    <ContentBackgroundImage image={BgLeaderboard}>
      <ContentPageTop>
        <View style={{
          flexDirection: 'row', 
          justifyContent: 'center', 
          alignItems: 'flex-end',
          gap: 10,
        }}>
          <View style={{flexDirection: 'column', gap: 5, justifyContent: 'flex-end', alignItems: 'center', width: 100}}>
            <View style={{width: 64, height: 64, borderRadius: 50, borderWidth: 2, borderColor: GlobalStylesValue.colorGrayTheme}}>
              <Image source={require("@/assets/images/user1.jpg")} style={{ width: '100%', height: '100%', borderRadius: 50}} />
            </View>
            <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 14, textAlign: 'center', color: GlobalStylesValue.colorInactiveMenu}}>Fadhli Majid</Text>
            <View style={{backgroundColor: 'white', height: 36, width: '100%', borderRadius: 50, borderWidth: 2, borderColor: GlobalStylesValue.colorYellowWhiteTheme, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 5}}>
              <DiamondIcon width={24} height={24} color={GlobalStylesValue.colorYellowWhiteTheme} />
              <Text style={{fontFamily: 'Poppins-Bold', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>1400</Text>
            </View>
            <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 18, color: GlobalStylesValue.colorInactiveMenu}}>#2</Text>
            <View style={{backgroundColor: GlobalStylesValue.colorYellowWhiteTheme, height: 60, width: '100%', borderTopLeftRadius: 15, borderTopRightRadius: 15}} />
          </View>
          <View style={{flexDirection: 'column', gap: 5, justifyContent: 'flex-end', alignItems: 'center', width: 100}}>
            <View style={{width: 64, height: 64, borderRadius: 50, borderWidth: 2, borderColor: GlobalStylesValue.colorGrayTheme}}>
              <Image source={require("@/assets/images/user1.jpg")} style={{ width: '100%', height: '100%', borderRadius: 50}} />
            </View>
            <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 14, textAlign: 'center', color: GlobalStylesValue.colorInactiveMenu}}>Asep Awaludin</Text>
            <View style={{backgroundColor: 'white', height: 36, width: '100%', borderRadius: 50, borderWidth: 2, borderColor: GlobalStylesValue.colorGreenTheme, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 5}}>
              <DiamondIcon width={24} height={24} color={GlobalStylesValue.colorGreenTheme} />
              <Text style={{fontFamily: 'Poppins-Bold', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>1600</Text>
            </View>
            <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 18, color: GlobalStylesValue.colorInactiveMenu}}>#1</Text>
            <View style={{backgroundColor: GlobalStylesValue.colorGreenTheme, height: 80, width: '100%', borderTopLeftRadius: 15, borderTopRightRadius: 15}} />
          </View>
          <View style={{flexDirection: 'column', gap: 5, justifyContent: 'flex-end', alignItems: 'center', width: 100}}>
            <View style={{width: 64, height: 64, borderRadius: 50, borderWidth: 2, borderColor: GlobalStylesValue.colorGrayTheme}}>
              <Image source={require("@/assets/images/user1.jpg")} style={{ width: '100%', height: '100%', borderRadius: 50}} />
            </View>
            <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 14, textAlign: 'center', color: GlobalStylesValue.colorInactiveMenu}}>Cecep Yunar Suanto</Text>
            <View style={{backgroundColor: 'white', height: 36, width: '100%', borderRadius: 50, borderWidth: 2, borderColor: GlobalStylesValue.colorPinkTheme, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 5}}>
              <DiamondIcon width={24} height={24} color={GlobalStylesValue.colorPinkTheme} />
              <Text style={{fontFamily: 'Poppins-Bold', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>1000</Text>
            </View>
            <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 18, color: GlobalStylesValue.colorInactiveMenu}}>#3</Text>
            <View style={{backgroundColor: GlobalStylesValue.colorPinkTheme, height: 40, width: '100%', borderTopLeftRadius: 15, borderTopRightRadius: 15}} />
          </View>
        </View>
      </ContentPageTop>
      <ContentPageBottom>
        <HedearContent title='Peringkat' />
        <View style={{paddingLeft: 12, paddingRight: 12}}>
          {data.map((el, index) => (
            <CardListBadge key={index} number={el.number} point={el.point} name={el.name} isUp={el.isUp} />
          ))}
        </View>
      </ContentPageBottom>
    </ContentBackgroundImage>
  );
}
