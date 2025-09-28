const BgProfile = require('../../assets/images/bg-profile.jpg');
import CardGradient from '@/components/ui/CardGradient';
import ContentBackgroundImage from '@/components/ui/ContentBackgroundImage';
import ContentPageBottom from '@/components/ui/ContentPageBottom';
import ContentPageTop from '@/components/ui/ContentPageTop';
import HedearContent from '@/components/ui/HedearContent';
import ProfileCard from '@/components/ui/ProfileCard';
import { GlobalStylesValue } from '@/styles/global';
import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { ProfileType } from '../lib/types/ui/ProfileType';

export default function ProfileScreen() {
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
                <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                    <TouchableOpacity
                    style={{width: '48%'}}
                    onPress={() => router.push('/(tabs)/profileSickForm')}
                    >
                        <CardGradient firstcolor={'#E8B86C'} secondColor={'#DC9A9A'} width={'100%'} height={120} style={{}}>
                            <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                                <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 28, color: 'white'}}>Sakit</Text>
                            </View>
                        </CardGradient>
                    </TouchableOpacity>
                    <TouchableOpacity
                    style={{width: '48%'}}
                    onPress={() => router.push('/(tabs)/profileLeaveForm')}
                    >
                        <CardGradient firstcolor={'#85A5FA'} secondColor={'#A3DC9A'} width={'100%'} height={120}>
                            <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                                <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 28, color: 'white'}}>Ijin</Text>
                            </View>
                        </CardGradient>
                    </TouchableOpacity>
                </View>
            </View>
            <HedearContent title='Biodata' style={{marginTop: 20}} />
            <View style={{paddingHorizontal: 20}}>
                <CardGradient firstcolor={'#E1F2F9'} secondColor={'#E1F2F9'} width={'100%'} height={200}>
                    <View style={{flexDirection: 'column', justifyContent: 'center', padding: 20}}>
                        <View>
                            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Nama :</Text>
                            <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>{data.name}</Text>
                        </View>
                        <View style={{marginTop: 20}}>
                            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Tempat, Tanggal lahir :</Text>
                            <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>{data.birthPlace} {data.birthdate}</Text>
                        </View>
                        <View style={{marginTop: 20}}>
                            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Motto :</Text>
                            <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>{data.motto}</Text>
                        </View>
                    </View>
                </CardGradient>
            </View>
            <HedearContent title='Sekolah' style={{marginTop: 20}} />
            <View style={{paddingHorizontal: 20}}>
                <CardGradient firstcolor={'#E1F2F9'} secondColor={'#E1F2F9'} width={'100%'} height={150}>
                    <View style={{flexDirection: 'column', justifyContent: 'center', padding: 20}}>
                        <View>
                            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Sekolah :</Text>
                            <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>{data.school}</Text>
                        </View>
                        <View style={{marginTop: 20}}>
                            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Kelas :</Text>
                            <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>{data.className}</Text>
                        </View>
                    </View>
                </CardGradient>
            </View>
            <HedearContent title='Kontak' style={{marginTop: 20}} />
            <View style={{paddingHorizontal: 20, marginBottom: 20}}>
                <CardGradient firstcolor={'#E1F2F9'} secondColor={'#E1F2F9'} width={'100%'} height={200}>
                    <View style={{flexDirection: 'column', justifyContent: 'center', padding: 20}}>
                        <View>
                            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Email :</Text>
                            <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>{data.email}</Text>
                        </View>
                        <View style={{marginTop: 20}}>
                            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>No. Tlp :</Text>
                            <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>{data.phone}</Text>
                        </View>
                        <View style={{marginTop: 20}}>
                            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>Alamat :</Text>
                            <Text style={{fontFamily: 'Poppins-regular', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>{data.address}</Text>
                        </View>
                    </View>
                </CardGradient>
            </View>
        </ContentPageBottom>
        </ContentBackgroundImage>
    );
}
