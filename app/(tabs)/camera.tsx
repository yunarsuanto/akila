const BgProfile = require('../../assets/images/bg-profile.jpg');
import CardGradient from '@/components/ui/CardGradient';
import ContentBackgroundImage from '@/components/ui/ContentBackgroundImage';
import ContentPageBottom from '@/components/ui/ContentPageBottom';
import ContentPageTop from '@/components/ui/ContentPageTop';
import HedearContent from '@/components/ui/HedearContent';
import ProfileCard from '@/components/ui/ProfileCard';
import { GlobalStylesValue } from '@/styles/global';
import Checkbox from 'expo-checkbox';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, Text, View } from 'react-native';
import { PresenceType } from '../lib/types/ui/PresenceType';
import { ProfileType } from '../lib/types/ui/ProfileType';

export default function CameraScreen() {
  const router = useRouter();
  const [presence, setPresence] = useState<PresenceType>({
    isPresent: false,
    isWithoutExplain: false,
    isLeave: false,
    isSick: false,
    isAwol: false,
  });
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
        <HedearContent title='Isi Kehadiran Hari Ini' style={{marginTop: 20}} />
        <View style={{paddingHorizontal: 20}}>
          <CardGradient firstcolor={'#E1F2F9'} secondColor={'#E1F2F9'} width={'100%'} height={200} style={{marginBottom: 10}}>
            <View style={{flexDirection: 'row', justifyContent: 'space-around', paddingLeft: 10, paddingVertical: 20, paddingRight: 30}}>
              <View style={{}}>
                <CardGradient firstcolor={'black'} secondColor={'black'} width={100} height={100}>
                  <Image source={require("@/assets/images/user1.jpg")} style={{width: '100%', height: '100%', borderRadius: 15}} />
                </CardGradient>
                <View style={{backgroundColor: '#ADE288', alignItems: 'center', marginTop: 10, borderRadius: 50}}>
                  <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>
                    Dik Chang'e
                  </Text>
                </View>
              </View>
              <View style={{flexDirection: 'column', justifyContent: 'center'}}>
                <View style={{flexDirection: 'row', marginVertical: 5}}>
                  <Checkbox value={presence.isPresent} onValueChange={(e: any) => {
                    if(e){
                      setPresence({
                        isPresent: e,
                        isWithoutExplain: false,
                        isLeave: false,
                        isSick: false,
                        isAwol: false,
                      })
                    }else{
                      setPresence({
                        isPresent: e,
                        isWithoutExplain: false,
                        isLeave: false,
                        isSick: false,
                        isAwol: false,
                      })
                    }
                  }} style={{marginHorizontal: 10}} />
                  <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Hadir</Text>
                </View>
                <View style={{flexDirection: 'row', marginVertical: 5}}>
                  <Checkbox value={presence.isLeave} onValueChange={(e: any) => {
                    if(e){
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: false,
                        isLeave: e,
                        isSick: false,
                        isAwol: false,
                      })
                    }else{
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: false,
                        isLeave: e,
                        isSick: false,
                        isAwol: false,
                      })
                    }
                  }} style={{marginHorizontal: 10}} />
                  <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Ijin</Text>
                </View>
                <View style={{flexDirection: 'row', marginVertical: 5}}>
                  <Checkbox value={presence.isSick} onValueChange={(e: any) => {
                    if(e){
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: false,
                        isLeave: false,
                        isSick: e,
                        isAwol: false,
                      })
                    }else{
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: false,
                        isLeave: false,
                        isSick: e,
                        isAwol: false,
                      })
                    }
                  }} style={{marginHorizontal: 10}} />
                  <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Sakit</Text>
                </View>
                <View style={{flexDirection: 'row', marginVertical: 5}}>
                  <Checkbox value={presence.isAwol} onValueChange={(e: any) => {
                    if(e){
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: false,
                        isLeave: false,
                        isSick: false,
                        isAwol: e,
                      })
                    }else{
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: false,
                        isLeave: false,
                        isSick: false,
                        isAwol: e,
                      })
                    }
                  }} style={{marginHorizontal: 10}} />
                  <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Alpha</Text>
                </View>
                <View style={{flexDirection: 'row', marginVertical: 5}}>
                  <Checkbox value={presence.isWithoutExplain} onValueChange={(e: any) => {
                    if(e){
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: e,
                        isLeave: false,
                        isSick: false,
                        isAwol: false,
                      })
                    }else{
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: e,
                        isLeave: false,
                        isSick: false,
                        isAwol: false,
                      })
                    }
                  }} style={{marginHorizontal: 10}} />
                  <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Tanpa Keterangan</Text>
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
                <View style={{backgroundColor: '#ADE288', alignItems: 'center', marginTop: 10, borderRadius: 50}}>
                  <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>
                    Separman
                  </Text>
                </View>
              </View>
              <View style={{flexDirection: 'column', justifyContent: 'center'}}>
                <View style={{flexDirection: 'row', marginVertical: 5}}>
                  <Checkbox value={presence.isPresent} onValueChange={(e: any) => {
                    if(e){
                      setPresence({
                        isPresent: e,
                        isWithoutExplain: false,
                        isLeave: false,
                        isSick: false,
                        isAwol: false,
                      })
                    }else{
                      setPresence({
                        isPresent: e,
                        isWithoutExplain: false,
                        isLeave: false,
                        isSick: false,
                        isAwol: false,
                      })
                    }
                  }} style={{marginHorizontal: 10}} />
                  <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Hadir</Text>
                </View>
                <View style={{flexDirection: 'row', marginVertical: 5}}>
                  <Checkbox value={presence.isLeave} onValueChange={(e: any) => {
                    if(e){
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: false,
                        isLeave: e,
                        isSick: false,
                        isAwol: false,
                      })
                    }else{
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: false,
                        isLeave: e,
                        isSick: false,
                        isAwol: false,
                      })
                    }
                  }} style={{marginHorizontal: 10}} />
                  <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Ijin</Text>
                </View>
                <View style={{flexDirection: 'row', marginVertical: 5}}>
                  <Checkbox value={presence.isSick} onValueChange={(e: any) => {
                    if(e){
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: false,
                        isLeave: false,
                        isSick: e,
                        isAwol: false,
                      })
                    }else{
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: false,
                        isLeave: false,
                        isSick: e,
                        isAwol: false,
                      })
                    }
                  }} style={{marginHorizontal: 10}} />
                  <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Sakit</Text>
                </View>
                <View style={{flexDirection: 'row', marginVertical: 5}}>
                  <Checkbox value={presence.isAwol} onValueChange={(e: any) => {
                    if(e){
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: false,
                        isLeave: false,
                        isSick: false,
                        isAwol: e,
                      })
                    }else{
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: false,
                        isLeave: false,
                        isSick: false,
                        isAwol: e,
                      })
                    }
                  }} style={{marginHorizontal: 10}} />
                  <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Alpha</Text>
                </View>
                <View style={{flexDirection: 'row', marginVertical: 5}}>
                  <Checkbox value={presence.isWithoutExplain} onValueChange={(e: any) => {
                    if(e){
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: e,
                        isLeave: false,
                        isSick: false,
                        isAwol: false,
                      })
                    }else{
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: e,
                        isLeave: false,
                        isSick: false,
                        isAwol: false,
                      })
                    }
                  }} style={{marginHorizontal: 10}} />
                  <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Tanpa Keterangan</Text>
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
                <View style={{backgroundColor: '#ADE288', alignItems: 'center', marginTop: 10, borderRadius: 50}}>
                  <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>
                    Sutrisno
                  </Text>
                </View>
              </View>
              <View style={{flexDirection: 'column', justifyContent: 'center'}}>
                <View style={{flexDirection: 'row', marginVertical: 5}}>
                  <Checkbox value={presence.isPresent} onValueChange={(e:any) => {
                    if(e){
                      setPresence({
                        isPresent: e,
                        isWithoutExplain: false,
                        isLeave: false,
                        isSick: false,
                        isAwol: false,
                      })
                    }else{
                      setPresence({
                        isPresent: e,
                        isWithoutExplain: false,
                        isLeave: false,
                        isSick: false,
                        isAwol: false,
                      })
                    }
                  }} style={{marginHorizontal: 10}} />
                  <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Hadir</Text>
                </View>
                <View style={{flexDirection: 'row', marginVertical: 5}}>
                  <Checkbox value={presence.isLeave} onValueChange={(e: any) => {
                    if(e){
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: false,
                        isLeave: e,
                        isSick: false,
                        isAwol: false,
                      })
                    }else{
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: false,
                        isLeave: e,
                        isSick: false,
                        isAwol: false,
                      })
                    }
                  }} style={{marginHorizontal: 10}} />
                  <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Ijin</Text>
                </View>
                <View style={{flexDirection: 'row', marginVertical: 5}}>
                  <Checkbox value={presence.isSick} onValueChange={(e: any) => {
                    if(e){
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: false,
                        isLeave: false,
                        isSick: e,
                        isAwol: false,
                      })
                    }else{
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: false,
                        isLeave: false,
                        isSick: e,
                        isAwol: false,
                      })
                    }
                  }} style={{marginHorizontal: 10}} />
                  <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Sakit</Text>
                </View>
                <View style={{flexDirection: 'row', marginVertical: 5}}>
                  <Checkbox value={presence.isAwol} onValueChange={(e: any) => {
                    if(e){
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: false,
                        isLeave: false,
                        isSick: false,
                        isAwol: e,
                      })
                    }else{
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: false,
                        isLeave: false,
                        isSick: false,
                        isAwol: e,
                      })
                    }
                  }} style={{marginHorizontal: 10}} />
                  <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Alpha</Text>
                </View>
                <View style={{flexDirection: 'row', marginVertical: 5}}>
                  <Checkbox value={presence.isWithoutExplain} onValueChange={(e: any) => {
                    if(e){
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: e,
                        isLeave: false,
                        isSick: false,
                        isAwol: false,
                      })
                    }else{
                      setPresence({
                        isPresent: false,
                        isWithoutExplain: e,
                        isLeave: false,
                        isSick: false,
                        isAwol: false,
                      })
                    }
                  }} style={{marginHorizontal: 10}} />
                  <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Tanpa Keterangan</Text>
                </View>
              </View>
            </View>
          </CardGradient>
        </View>
      </ContentPageBottom>
    </ContentBackgroundImage>
  );
}
