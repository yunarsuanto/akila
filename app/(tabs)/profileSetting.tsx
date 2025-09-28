const BgProfile = require('../../assets/images/bg-profileSetting.jpg');
import ContentBackgroundImage from '@/components/ui/ContentBackgroundImage';
import ContentPageBottom from '@/components/ui/ContentPageBottom';
import ContentPageTop from '@/components/ui/ContentPageTop';
import HedearContent from '@/components/ui/HedearContent';
import ProfileCard from '@/components/ui/ProfileCard';
import ProfileContentList from '@/components/ui/ProfileContentList';
import React from 'react';
import { View } from 'react-native';
import { ProfileType } from '../lib/types/ui/ProfileType';

export default function ProfileSettingScreen() {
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
        <HedearContent title='Pengaturan Akun' />
        <View style={{paddingHorizontal: 20}}>
          <ProfileContentList title={'Biodata'} description={'Perbarui'} link="/(tabs)/profileBiodata" />
          <ProfileContentList title={'Sekolah'} description={'Perbarui'} link="/(tabs)/profileSchool" />
          <ProfileContentList title={'Kontak'} description={'Perbarui'} link="/(tabs)/profileContact" />
          <ProfileContentList title={'Ubah Password'} description={'Perbarui'} link="/(tabs)/profileChangePassword" />
        </View>
        <HedearContent title='Bantuan' />
        <View style={{paddingHorizontal: 20}}>
          <ProfileContentList title={'F.A.Q'} description={'Lihat'} link="/(tabs)/leaderboard" />
          <ProfileContentList title={'Kebijakan Privasi'} description={'Lihat'} link="/(tabs)/leaderboard" />
          <ProfileContentList title={'Umpan Balik'} description={'Kirim'} link="/(tabs)/leaderboard" />
        </View>
      </ContentPageBottom>
    </ContentBackgroundImage>
  );
}
