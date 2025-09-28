// Make sure the image exists at the specified path, or update the path below if needed
const BgProfile = require('../../assets/images/bg-profileSetting.jpg');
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

export default function ProfileChangePasswordScreen() {
  const data:ProfileType = {
    name: 'Dik Cang-e',
    email: '',
    phone: '',
    address: '',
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
    birthdate: '',
    birthPlace: '',
    password: '',
  }
  return (
    <ContentBackgroundImage image={BgProfile}>
      <ContentPageTop>
        <ProfileCard data={data} />
      </ContentPageTop>
      <ContentPageBottom>
        <HedearContent title='Ubah Password' />
        <TextInputComponent text='Password' type='text' icon='password-icon' close={(e: any) => {
          console.log('---- e')
          console.log(e)
          console.log('---- e')
        }} />
        <TextInputComponent text='Ulangi Password' type='text' icon='password-icon' close={(e: any) => {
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
