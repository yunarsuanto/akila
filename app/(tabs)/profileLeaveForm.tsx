const BgProfile = require('../../assets/images/bg-profile.jpg');
import ButtonSaveCancel from '@/components/ui/ButtonSaveCancel';
import ContentBackgroundImage from '@/components/ui/ContentBackgroundImage';
import ContentPageBottom from '@/components/ui/ContentPageBottom';
import ContentPageTop from '@/components/ui/ContentPageTop';
import HedearContent from '@/components/ui/HedearContent';
import ProfileCard from '@/components/ui/ProfileCard';
import TextInputComponent from '@/components/ui/TextInputComponent';
import { GlobalStylesValue } from '@/styles/global';
import React from 'react';
import { Text, View } from 'react-native';
import { ProfileType } from '../lib/types/ui/ProfileType';

export default function ProfileLeaveFormScreen() {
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
        <HedearContent title='Formulir Ijin' />
        <TextInputComponent text='Mulai' type='text' icon='calendar-icon' close={(e: any) => {
            console.log('---- e')
            console.log(e)
            console.log('---- e')
        }} />
        <TextInputComponent text='Sampai' type='text' icon='calendar-icon' close={(e: any) => {
            console.log('---- e')
            console.log(e)
            console.log('---- e')
        }} />
        <TextInputComponent text='Keterangan' type='textarea' icon='' close={(e: any) => {
            console.log('---- e')
            console.log(e)
            console.log('---- e')
        }} />
        <TextInputComponent text='Upload' type='text' icon='upload' close={(e: any) => {
            console.log('---- e')
            console.log(e)
            console.log('---- e')
        }} />
        <ButtonSaveCancel />
        <View style={{marginHorizontal: 30, marginBottom: 30}}>
            <Text style={{fontFamily: 'Poppins-Italic', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>
            *Sertakan lampiran keterangan pada kolom upload apabila ada.
            </Text>
        </View>
      </ContentPageBottom>
    </ContentBackgroundImage>
  );
}
