import ArrowRightIcon from '@/assets/icons/ArrowRightIcon';
import DiamondIcon from '@/assets/icons/DiamondIcon';
import GuardIcon from '@/assets/icons/GuardIcon';
import CardGradient from '@/components/ui/CardGradient';
import { GlobalStyles, GlobalStylesValue } from '@/styles/global';
import React, { useEffect, useState } from 'react';
import { Dimensions, Image, ImageBackground, ScrollView, StyleSheet, Text, View } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { BarChart } from 'react-native-svg-charts';


interface MyCarousel {
  title: string
  firstColor: string
  secondColor: string
}
export default function HomeScreen() {
  const { width } = Dimensions.get('window');
  const originalData = [
    { title: 'bagde 1', firstColor: GlobalStylesValue.colorBlueTheme, secondColor: GlobalStylesValue.colorBlueWhiteTheme },
    { title: 'bagde 2', firstColor: GlobalStylesValue.colorYellowTheme, secondColor: GlobalStylesValue.colorYellowWhiteTheme },
    { title: 'bagde 3', firstColor: GlobalStylesValue.colorGreenTheme, secondColor: GlobalStylesValue.colorGreenWhiteTheme },
    { title: 'bagde 4', firstColor: GlobalStylesValue.colorPinkTheme, secondColor: GlobalStylesValue.colorPinkWhiteTheme },
    { title: 'bagde 5', firstColor: GlobalStylesValue.colorPurpleTheme, secondColor: GlobalStylesValue.colorPurpleWhiteTheme },
    { title: 'bagde 6', firstColor: GlobalStylesValue.colorRedTheme, secondColor: GlobalStylesValue.colorRedWhiteTheme },
  ];
  const [dataSlider, setDataSlider] = useState<MyCarousel[][]>([])
  function createSlidingWindow (data: any[], size: number){
    const result = [];
    for (let i = 0; i <= data.length - size; i++) {
      result.push(data.slice(i, i + size));
    }
    return result;
  };

  useEffect(() => {
    if(originalData.length > 4 && dataSlider.length == 0){
      setDataSlider(createSlidingWindow(originalData, 4))
    }
  }, [originalData, dataSlider]); 
  return (
    <ImageBackground 
      source={require('@/assets/images/bg-home.png')}
      style={{flex: 1, width: '100%', height: '100%'}}
    >
      <View style={GlobalStyles.containterScreen}>
        <View style={{minHeight: 160, marginTop: 90}}>
          <View style={{
            flexDirection: 'row', 
            gap: 10, 
            flex: 1, 
            justifyContent: 'center', 
            alignItems: 'center', 
            paddingHorizontal: 5
          }}>
            <View style={{height: 150, width: 150}}>
              <Image 
                source={require('@/assets/images/component-home-1.png')}
                style={{width: '100%', height: '100%'}}
                resizeMode="contain"
              />
            </View>
            <View style={{height: 150, width: 150, flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
              <View style={{height: 80, width: 150, flexDirection: 'row', gap: 10, justifyContent: 'center', alignItems: 'center'}}>
                <View>
                  <Text style={{color: GlobalStylesValue.colorInactiveMenu, textAlign: 'right', fontFamily: 'Poppins-Bold', fontSize: 16, lineHeight: 16}}>Rabu,</Text>
                  <Text style={{color: GlobalStylesValue.colorInactiveMenu, textAlign: 'right', fontFamily: 'Poppins-Medium', fontSize: 16}}>Agustus</Text>
                </View>
                <Text style={{textAlign: 'right', fontFamily: 'Poppins-Bold', fontSize: 48, lineHeight: 48, color: 'yellow', textShadowColor: 'black',textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 3}}>6</Text>
              </View>
              <View style={{height: 80, width: 150, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 5}}>
                <Text style={{fontFamily: 'Poppins-Medium', fontSize: 10, textAlign: 'right', color: GlobalStylesValue.colorInactiveMenu}}>Diajar nu bener tong maen game wae. Mobel lejen weh hayoh.. ai ulangan penteun 3 ngendog siah!</Text>
              </View>
            </View>
          </View>
        </View>
        <View style={{ flex: 1, borderRadius: 15, backgroundColor: 'white', paddingTop: 10 }}>
          <ScrollView
            style={{ flex: 1, 
              paddingTop: 10
            }}
            contentContainerStyle={{ paddingBottom: 30}}
            showsVerticalScrollIndicator={false}
          >
            <View style={{width: '100%', overflow: 'hidden'}}>
              <View>
                <View style={{flexDirection: 'row', paddingLeft: 20, paddingRight: 20, justifyContent: 'space-between', marginBottom: 10}}>
                  <Text style={{fontFamily: 'Poppins-Medium', fontSize: 16, color: GlobalStylesValue.colorBlueTheme}}>Badges</Text>
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: GlobalStylesValue.colorBlueTheme}}>
                      View All
                    </Text>
                    <ArrowRightIcon width={GlobalStylesValue.sizeIconSmall} height={GlobalStylesValue.sizeIconSmall} color={GlobalStylesValue.colorBlueTheme} style={{}} />
                  </View>
                </View>
                <Carousel
                  width={width}
                  height={80}
                  data={dataSlider}
                  renderItem={({ item }) => (
                    <View style={{flexDirection: 'row', paddingLeft: 20, paddingRight: 20, justifyContent: 'space-between'}}>
                      {item.map((el, index) => (
                        <CardGradient key={index} firstcolor={el.firstColor} secondColor={el.secondColor} width={70} height={70}>
                          <View style={{flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center'}}>
                            <GuardIcon width={GlobalStylesValue.sizeIconMedium} height={GlobalStylesValue.sizeIconMedium} color='white' style={{marginTop: 10}} />
                            <Text style={{fontFamily: 'Poppins-Medium', paddingTop: 10, fontSize: 10, color: 'white'}}>{el.title}</Text>
                          </View>
                        </CardGradient>
                      ))}
                    </View>
                  )}
                />
              </View>
              <View style={{height: 215, paddingTop: 10, paddingBottom: 10, paddingLeft: 30, paddingRight: 30}}>
                  <View style={{backgroundColor: GlobalStylesValue.colorCreamTheme, height: '100%', borderRadius: 25, justifyContent: 'space-between', padding: 20}}>
                    <View>
                      <Text style={{fontFamily: 'Poppins-Medium', fontSize: 16}}>Point Kehadiran</Text>
                    </View>
                    <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                      <CardGradient firstcolor={GlobalStylesValue.colorYellowTheme} secondColor={GlobalStylesValue.colorYellowWhiteTheme} width={120} height={120}>
                        <View style={{flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center'}}>
                          <DiamondIcon width={64} height={64} color='white' style={{marginTop: 10}} />
                          <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 28, color: 'white'}}>1400</Text>
                        </View>
                      </CardGradient>
                      <CardGradient firstcolor={GlobalStylesValue.colorGreenTheme} secondColor={GlobalStylesValue.colorGreenWhiteTheme} width={120} height={120}>
                        <View style={{flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', marginTop: 15}}>
                          <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 14, color: 'white'}}>Peringkat</Text>
                          <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 28, color: 'white'}}>10</Text>
                          <Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: 'white'}}>
                            dari
                            <Text style={{ fontFamily: 'Poppins-SemiBold' }}> 2525 </Text> 
                            siswa
                          </Text>
                        </View>
                      </CardGradient>
                    </View>
                  </View>
              </View>
              <View style={{height: 215, paddingTop: 10, paddingBottom: 50, paddingLeft: 30, paddingRight: 30}}>
                  <View style={{backgroundColor: GlobalStylesValue.colorBlueGrayTheme, height: '100%', borderRadius: 25, justifyContent: 'space-between', padding: 20}}>
                    <View style={{justifyContent: 'space-between', flexDirection: 'row'}}>
                      <Text style={{fontFamily: 'Poppins-Medium', fontSize: 16}}>Kehadiran</Text>
                      <Text style={{fontFamily: 'Poppins-Medium', fontSize: 10, color: GlobalStylesValue.colorBlueTheme}}>Laporkan</Text>
                    </View>
                    <View style={{height: 120}}>
                      <BarChart
                        style={{ flex: 1 }}
                        data={[10, 20, 13, 16, 26, 73, 45, 12, 34]}
                        svg={{ fill: GlobalStylesValue.colorPurpleWhiteTheme }}
                        contentInset={{ top: 30, bottom: 30 }}
                      >
                      </BarChart>
                    </View>
                  </View>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  slide: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 200,
  },
  card: {
    width: 70,
    height: 100,
    backgroundColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
    borderRadius: 10,
  },
});