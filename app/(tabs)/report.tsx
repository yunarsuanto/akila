import EmojiDazeIcon from '@/assets/icons/EmojiDazeIcon';
import CardGradient from '@/components/ui/CardGradient';
import ContentBackgroundImage from '@/components/ui/ContentBackgroundImage';
import ContentPageBottom from '@/components/ui/ContentPageBottom';
import ContentPageTop from '@/components/ui/ContentPageTop';
import HedearContent from '@/components/ui/HedearContent';
import ProfileCard from '@/components/ui/ProfileCard';
import { GlobalStylesValue } from '@/styles/global';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, Text, View } from 'react-native';
import { ProfileType } from '../lib/types/ui/ProfileType';
const BgProfile = require('../../assets/images/bg-profile.jpg');

export default function ReportScreen() {
    const router = useRouter();
    const data:ProfileType = {
        name: 'Dik Cang-e',
        email: 'cecepyunar@gmail.com',
        phone: '087799749729',
        address: 'Jalan Pagarsih Gg. Siti Mariah III',
        regency: '',
        district: '',
        village: '',
        postalCode: 0,
        image: '@/assets/images/user1.jpg',
        className: 'Al Biyuti',
        levelEducation: 'Kelas 17',
        subjectName: '',
        school: 'SMAN 1 Bandung',
        motto: 'Utamakan Sarapan bukan harapan.',
        birthdate: '10-10-2010',
        birthPlace: 'Bandung',
        password: '',
    }
    return (
        <ContentBackgroundImage image={BgProfile}>
        <ContentPageTop>
            <ProfileCard data={data} />
        </ContentPageTop>
        <ContentPageBottom>
          <HedearContent title='Tidak Bisa Hadir' />
          <View style={{paddingHorizontal: 20}}>
            <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20}}>
              <CardGradient firstcolor={'#E8B86C'} secondColor={'#DC9A9A'} width={'48%'} height={120} style={{}}>
                <View style={{flex: 1, flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
                  <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 14, color: 'white'}}>Sakit</Text>
                  <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 28, color: 'white'}}>2</Text>
                  <Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: 'white'}}>Bulan ini</Text>
                </View>
              </CardGradient>
              <CardGradient firstcolor={'#85A5FA'} secondColor={'#A3DC9A'} width={'48%'} height={120}>
                <View style={{flex: 1, flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
                  <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 14, color: 'white'}}>Ijin</Text>
                  <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 28, color: 'white'}}>1</Text>
                  <Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: 'white'}}>Bulan ini</Text>
                </View>
              </CardGradient>
            </View>
            <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
              <CardGradient firstcolor={'#F29898'} secondColor={'#D991E7'} width={'48%'} height={120} style={{}}>
                <View style={{flex: 1, flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
                  <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 14, color: 'white'}}>Tidak Hadir</Text>
                  <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 28, color: 'white'}}>2</Text>
                  <Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: 'white'}}>Bulan ini</Text>
                </View>
              </CardGradient>
              <CardGradient firstcolor={'#E8B86C'} secondColor={'#8A38F5'} width={'48%'} height={120}>
                <View style={{flex: 1, flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
                  <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 14, color: 'white'}}>Terlambat</Text>
                  <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 28, color: 'white'}}>10</Text>
                  <Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: 'white'}}>Bulan ini</Text>
                </View>
              </CardGradient>
            </View>
          </View>
          <HedearContent title='Log Kehadiran' style={{marginTop: 20}} />
          <View style={{paddingHorizontal: 20}}>
            <CardGradient firstcolor={'#E1F2F9'} secondColor={'#E1F2F9'} width={'100%'} height={200} style={{marginBottom: 10}}>
              <View style={{flexDirection: 'row', justifyContent: 'space-around', paddingLeft: 10, paddingVertical: 20, paddingRight: 30}}>
                <View style={{}}>
                  <CardGradient firstcolor={'black'} secondColor={'black'} width={100} height={100}>
                    <Image source={require("@/assets/images/user1.jpg")} style={{width: '100%', height: '100%', borderRadius: 15}} />
                  </CardGradient>
                  <View style={{backgroundColor: '#ADE288', alignItems: 'center', marginTop: 10, borderRadius: 50}}>
                    <Text style={{fontFamily: 'Poppins-Bold', fontSize: 10, color: GlobalStylesValue.colorInactiveMenu}}>Hadir</Text>
                  </View>
                </View>
                <View style={{flexDirection: 'column', justifyContent: 'center'}}>
                  <View>
                    <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu, lineHeight: 23}}>
                      pada: {'\n'}
                      <Text style={{fontSize: 12}}>
                        Kamis, 07 Agustus 2025 {'\n'}
                        13:46 WIB
                      </Text>
                      {'\n'}
                      Keterangan : {'\n'}
                      - {'\n'}
                      Lampiran : {'\n'}
                      - {'\n'}
                    </Text>
                  </View>
                </View>
              </View>
            </CardGradient>
            <CardGradient firstcolor={'#E1F2F9'} secondColor={'#E1F2F9'} width={'100%'} height={200} style={{marginBottom: 10}}>
              <View style={{flexDirection: 'row', justifyContent: 'space-around', paddingLeft: 10, paddingVertical: 20, paddingRight: 30}}>
                <View style={{}}>
                  <CardGradient firstcolor={'black'} secondColor={'black'} width={100} height={100}>
                    <Image source={require("@/assets/images/user1.jpg")} style={{width: '100%', height: '100%', borderRadius: 15}} />
                  </CardGradient>
                  <View style={{backgroundColor: '#EDED00', alignItems: 'center', marginTop: 10, borderRadius: 50}}>
                    <Text style={{fontFamily: 'Poppins-Bold', fontSize: 10, color: GlobalStylesValue.colorInactiveMenu}}>Sakit</Text>
                  </View>
                </View>
                <View style={{flexDirection: 'column', justifyContent: 'center'}}>
                  <View>
                    <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu, lineHeight: 23}}>
                      pada: {'\n'}
                      <Text style={{fontSize: 12}}>
                        Kamis, 07 Agustus 2025 {'\n'}
                        13:46 WIB
                      </Text>
                      {'\n'}
                      Keterangan : {'\n'}
                      - {'\n'}
                      Lampiran : {'\n'}
                      - {'\n'}
                    </Text>
                  </View>
                </View>
              </View>
            </CardGradient>
            <CardGradient firstcolor={'#E1F2F9'} secondColor={'#E1F2F9'} width={'100%'} height={200} style={{marginBottom: 10}}>
              <View style={{flexDirection: 'row', justifyContent: 'space-around', paddingLeft: 10, paddingVertical: 20, paddingRight: 30}}>
                <View style={{}}>
                  <CardGradient firstcolor={'black'} secondColor={'black'} width={100} height={100}>
                    <Image source={require("@/assets/images/user1.jpg")} style={{width: '100%', height: '100%', borderRadius: 15}} />
                  </CardGradient>
                  <View style={{backgroundColor: '#85A5FA', alignItems: 'center', marginTop: 10, borderRadius: 50}}>
                    <Text style={{fontFamily: 'Poppins-Bold', fontSize: 10, color: 'white'}}>Ijin</Text>
                  </View>
                </View>
                <View style={{flexDirection: 'column', justifyContent: 'center'}}>
                  <View>
                    <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu, lineHeight: 23}}>
                      pada: {'\n'}
                      <Text style={{fontSize: 12}}>
                        Kamis, 07 Agustus 2025 {'\n'}
                        13:46 WIB
                      </Text>
                      {'\n'}
                      Keterangan : {'\n'}
                      - {'\n'}
                      Lampiran : {'\n'}
                      - {'\n'}
                    </Text>
                  </View>
                </View>
              </View>
            </CardGradient>
            <CardGradient firstcolor={'#E1F2F9'} secondColor={'#E1F2F9'} width={'100%'} height={200} style={{marginBottom: 10}}>
              <View style={{flexDirection: 'row', justifyContent: 'space-around', paddingLeft: 10, paddingVertical: 20, paddingRight: 30}}>
                <View style={{}}>
                  <CardGradient firstcolor={'#F29898'} secondColor={'#F29898'} width={100} height={100}>
                    <EmojiDazeIcon width={100} height={100} color={'#FFDE63'} style={{}} />
                  </CardGradient>
                  <View style={{backgroundColor: '#F29898', alignItems: 'center', marginTop: 10, borderRadius: 50}}>
                    <Text style={{fontFamily: 'Poppins-Bold', fontSize: 10, color: 'white'}}>Alpha</Text>
                  </View>
                </View>
                <View style={{flexDirection: 'column', justifyContent: 'center'}}>
                  <View>
                    <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu, lineHeight: 23}}>
                      pada: {'\n'}
                      <Text style={{fontSize: 12}}>
                        Kamis, 07 Agustus 2025 {'\n'}
                        13:46 WIB
                      </Text>
                      {'\n'}
                      Keterangan : {'\n'}
                      - {'\n'}
                      Lampiran : {'\n'}
                      - {'\n'}
                    </Text>
                  </View>
                </View>
              </View>
            </CardGradient>
          </View>
        </ContentPageBottom>
        </ContentBackgroundImage>
    );
}
