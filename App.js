import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  StatusBar,
  Modal,
  ScrollView,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const ADMOB_CONFIG = {
  bannerId: 'ca-app-pub-3940256099942544/6300978111',
  rewardedId: 'ca-app-pub-3940256099942544/5224354917',
  interstitialId: 'ca-app-pub-3940256099942544/1033173712',
};

const LEVELS = [
  {
    id: 1,
    art: 'pomegranate_lantern',
    question: 'لغز شعبي مغربي:\nقدّو قد الفول، وعندو ميات رسول.. شنو هو؟',
    answer: 'رمانة',
    tiles: [
      { char: 'م', bg: '#216E58', border: '#134436' },
      { char: 'ا', bg: '#D49A3A', border: '#996B1E' },
      { char: 'ن', bg: '#C64B32', border: '#8A2E1B' },
      { char: 'ب', bg: '#216E58', border: '#134436' },
      { char: 'ت', bg: '#C64B32', border: '#8A2E1B' },
      { char: 'ق', bg: '#216E58', border: '#134436' },
      { char: 'ج', bg: '#216E58', border: '#134436' },
      { char: 'خ', bg: '#D49A3A', border: '#996B1E' },
      { char: 'ر', bg: '#C64B32', border: '#8A2E1B' },
      { char: 'ل', bg: '#216E58', border: '#134436' },
      { char: 'ة', bg: '#D49A3A', border: '#996B1E' },
      { char: 'س', bg: '#216E58', border: '#134436' },
    ],
    reward: 50,
  },
  {
    id: 2,
    art: 'teapot',
    question: 'مثل مغربي:\nاللي فات مات واللي جاي...',
    answer: 'مكتوب',
    tiles: [
      { char: 'م', bg: '#216E58', border: '#134436' },
      { char: 'ل', bg: '#D49A3A', border: '#996B1E' },
      { char: 'ك', bg: '#C64B32', border: '#8A2E1B' },
      { char: 'س', bg: '#216E58', border: '#134436' },
      { char: 'ت', bg: '#C64B32', border: '#8A2E1B' },
      { char: 'ر', bg: '#216E58', border: '#134436' },
      { char: 'ن', bg: '#216E58', border: '#134436' },
      { char: 'و', bg: '#D49A3A', border: '#996B1E' },
      { char: 'ب', bg: '#C64B32', border: '#8A2E1B' },
      { char: 'ي', bg: '#216E58', border: '#134436' },
      { char: 'ه', bg: '#D49A3A', border: '#996B1E' },
      { char: 'د', bg: '#216E58', border: '#134436' },
    ],
    reward: 60,
  },
  {
    id: 3,
    art: 'mosque',
    question: 'ثقافة مغربية:\nصومعة تاريخية شهيرة في الرباط؟',
    answer: 'حسان',
    tiles: [
      { char: 'ح', bg: '#216E58', border: '#134436' },
      { char: 'م', bg: '#D49A3A', border: '#996B1E' },
      { char: 'س', bg: '#C64B32', border: '#8A2E1B' },
      { char: 'ب', bg: '#216E58', border: '#134436' },
      { char: 'ا', bg: '#C64B32', border: '#8A2E1B' },
      { char: 'ق', bg: '#216E58', border: '#134436' },
      { char: 'ن', bg: '#216E58', border: '#134436' },
      { char: 'خ', bg: '#D49A3A', border: '#996B1E' },
      { char: 'ر', bg: '#C64B32', border: '#8A2E1B' },
      { char: 'ل', bg: '#216E58', border: '#134436' },
      { char: 'و', bg: '#D49A3A', border: '#996B1E' },
      { char: 'ف', bg: '#216E58', border: '#134436' },
    ],
    reward: 70,
  },
];

function MoroccanZelligeBorder() {
  return (
    <View style={styles.zelligeBorder}>
      <View style={[styles.tileDot, { backgroundColor: '#1F6A55' }]} />
      <View style={[styles.tileDot, { backgroundColor: '#D49A3A' }]} />
      <View style={[styles.tileDot, { backgroundColor: '#C64B32' }]} />
      <View style={[styles.tileDot, { backgroundColor: '#1F6A55' }]} />
      <View style={[styles.tileDot, { backgroundColor: '#D49A3A' }]} />
      <View style={[styles.tileDot, { backgroundColor: '#C64B32' }]} />
    </View>
  );
}

export default function App() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [coins, setCoins] = useState(350);
  const [hearts, setHearts] = useState(3);
  const [selectedIndices, setSelectedIndices] = useState([]);

  const [adModalVisible, setAdModalVisible] = useState(false);
  const [adCountdown, setAdCountdown] = useState(5);
  const [adTitle, setAdTitle] = useState('');
  const [adUnitId, setAdUnitId] = useState('');
  const [pendingAdAction, setPendingAdAction] = useState(null);

  const currentLevel = LEVELS[levelIndex] || LEVELS[0];
  const answerChars = currentLevel.answer.split('');

  useEffect(() => {
    if (!adModalVisible) return;
    if (adCountdown <= 0) return;

    const timer = setTimeout(() => {
      setAdCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [adModalVisible, adCountdown]);

  const startVideoAd = (title, unitId, actionType) => {
    setAdTitle(title);
    setAdUnitId(unitId);
    setPendingAdAction(actionType);
    setAdCountdown(5);
    setAdModalVisible(true);
  };

  const handleFinishAd = () => {
    setAdModalVisible(false);
    if (pendingAdAction === 'earn_coins') {
      setCoins((c) => c + 100);
      Alert.alert('تمت مشاهدة الإعلان', 'ربحت 100 نقطة ذهبية لشراء الحروف');
    } else if (pendingAdAction === 'skip_level') {
      setSelectedIndices([]);
      setLevelIndex((prev) => (prev + 1 < LEVELS.length ? prev + 1 : 0));
    } else if (pendingAdAction === 'reveal_idea') {
      const nextPos = selectedIndices.length;
      if (nextPos < answerChars.length) {
        const targetChar = answerChars[nextPos];
        const matchingIndex = currentLevel.tiles.findIndex(
          (item, idx) => item.char === targetChar && !selectedIndices.includes(idx)
        );
        if (matchingIndex !== -1) {
          setSelectedIndices((prev) => [...prev, matchingIndex]);
        }
      }
    }
    setPendingAdAction(null);
  };

  const handlePickLetter = (index) => {
    if (selectedIndices.includes(index)) return;
    if (selectedIndices.length >= answerChars.length) return;

    const nextSelected = [...selectedIndices, index];
    setSelectedIndices(nextSelected);

    if (nextSelected.length === answerChars.length) {
      const formedWord = nextSelected.map((i) => currentLevel.tiles[i].char).join('');
      if (formedWord === currentLevel.answer) {
        setTimeout(() => {
          setCoins((c) => c + currentLevel.reward);
          Alert.alert(
            'مبروك الجواب صحيح',
            `الكلمة هي: ${currentLevel.answer} (+${currentLevel.reward})`,
            [
              {
                text: 'التالي',
                onPress: () => {
                  setSelectedIndices([]);
                  setLevelIndex((prev) => (prev + 1 < LEVELS.length ? prev + 1 : 0));
                },
              },
            ]
          );
        }, 200);
      } else {
        setTimeout(() => {
          setHearts((h) => (h > 1 ? h - 1 : 3));
          Alert.alert('خطأ في الكلمة', 'حاول مرة أخرى');
          setSelectedIndices([]);
        }, 250);
      }
    }
  };

  const handleRemoveLast = () => {
    setSelectedIndices((prev) => prev.slice(0, -1));
  };

  const handleRevealLetter = () => {
    const nextPos = selectedIndices.length;
    if (nextPos >= answerChars.length) return;

    if (coins < 50) {
      Alert.alert(
        'رصيدك غير كافي',
        'شاهد فيديو لربح 100 نقطة ذهبية',
        [
          { text: 'إلغاء', style: 'cancel' },
          {
            text: 'مشاهدة فيديو (+100)',
            onPress: () =>
              startVideoAd(
                'إعلان فيديو لربح 100 نقطة',
                ADMOB_CONFIG.rewardedId,
                'earn_coins'
              ),
          },
        ]
      );
      return;
    }

    const targetChar = answerChars[nextPos];
    const matchingIndex = currentLevel.tiles.findIndex(
      (item, idx) => item.char === targetChar && !selectedIndices.includes(idx)
    );

    if (matchingIndex !== -1) {
      setCoins((c) => c - 50);
      setSelectedIndices((prev) => [...prev, matchingIndex]);
    }
  };

  const handleSkipLevel = () => {
    startVideoAd(
      'إعلان فيديو لتخطي السؤال',
      ADMOB_CONFIG.interstitialId,
      'skip_level'
    );
  };

  const handleDailyChallenge = () => {
    startVideoAd(
      'إعلان تحدي اليوم (+100)',
      ADMOB_CONFIG.rewardedId,
      'earn_coins'
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4EAD4" />
      <View style={styles.appContainer}>
        {/* الزخرفة الجانبية اليسرى */}
        <View style={styles.leftBorderDecor}>
          <MoroccanZelligeBorder />
        </View>

        {/* المحتوى الرئيسي */}
        <View style={styles.mainCanvas}>
          {/* شريط الإحصائيات العلوي */}
          <View style={styles.topStatsRow}>
            <View style={styles.levelBadge}>
              <Text style={styles.levelBadgeText}>المستوى {currentLevel.id}</Text>
            </View>

            <View style={styles.statPill}>
              <Text style={styles.statIcon}>🪙</Text>
              <Text style={styles.statNumber}>{coins}</Text>
            </View>

            <View style={styles.statPill}>
              <Text style={styles.statIcon}>❤️</Text>
              <Text style={styles.statNumber}>{hearts}</Text>
            </View>

            <TouchableOpacity style={styles.gearButton}>
              <Text style={styles.gearText}>⚙️</Text>
            </TouchableOpacity>
          </View>

          {/* عنوان اللعبة */}
          <View style={styles.headerContainer}>
            <View style={styles.titleWrapper}>
              <Text style={styles.titleKalimat}>كلمات</Text>
              <Text style={styles.titleMaghribiya}>مَغْرِبِيَّة</Text>
            </View>
            <View style={styles.ribbonWrapper}>
              <Text style={styles.ribbonText}>حجايات وأمثال شعبية</Text>
            </View>
          </View>

          {/* كارت اللغز والرمانة */}
          <View style={styles.riddleCard}>
            <View style={styles.archDecorTop} />
            <View style={styles.illustrationBox}>
              <Text style={styles.illustrationEmoji}>🍎 🏮</Text>
            </View>
            <Text style={styles.questionText}>{currentLevel.question}</Text>
          </View>

          {/* خانات الإجابة */}
          <View style={styles.answerSlotsRow}>
            {answerChars.map((_, idx) => {
              const pickedIdx = selectedIndices[idx];
              const letter = pickedIdx !== undefined ? currentLevel.tiles[pickedIdx].char : '';
              return (
                <TouchableOpacity
                  key={idx}
                  activeOpacity={0.8}
                  onPress={handleRemoveLast}
                  style={[styles.slotBox, letter ? styles.slotBoxFilled : null]}
                >
                  <Text style={styles.slotLetter}>{letter}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* لوحة الحروف */}
          <View style={styles.keyboardContainer}>
            <View style={styles.keyboardGrid}>
              {currentLevel.tiles.map((tile, idx) => {
                const isUsed = selectedIndices.includes(idx);
                return (
                  <TouchableOpacity
                    key={idx}
                    activeOpacity={0.75}
                    disabled={isUsed}
                    onPress={() => handlePickLetter(idx)}
                    style={[
                      styles.tileButton,
                      {
                        backgroundColor: isUsed ? '#DCD3C4' : tile.bg,
                        borderBottomColor: isUsed ? '#B8AE9E' : tile.border,
                      },
                    ]}
                  >
                    <Text style={[styles.tileText, isUsed && { color: '#9E9484' }]}>
                      {tile.char}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* أزرار المساعدة السفلية */}
          <View style={styles.actionButtonsRow}>
            <TouchableOpacity style={styles.actionBtn} onPress={handleRevealLetter}>
              <Text style={styles.btnIcon}>💡</Text>
              <Text style={styles.btnLabel}>كشف حرف</Text>
              <Text style={styles.btnCost}>(50 🪙)</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionBtn} onPress={handleSkipLevel}>
              <Text style={styles.btnIcon}>🎬</Text>
              <Text style={styles.btnLabel}>تخطي السؤال</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionBtn} onPress={handleDailyChallenge}>
              <Text style={styles.btnIcon}>🎁</Text>
              <Text style={styles.btnLabel}>تحدي اليوم</Text>
            </TouchableOpacity>
          </View>

          {/* مساحة الإعلان السفلي */}
          <View style={styles.bottomAdPlaceholder}>
            <Text style={styles.adPlaceholderText}>إعلان بانر AdMob</Text>
          </View>
        </View>

        {/* الزخرفة الجانبية اليمنى */}
        <View style={styles.rightBorderDecor}>
          <MoroccanZelligeBorder />
        </View>

        {/* نافذة الإعلانات */}
        <Modal visible={adModalVisible} transparent animationType="fade">
          <View style={styles.adOverlay}>
            <View style={styles.adCard}>
              <Text style={styles.adBadgeText}>AdMob Video</Text>
              <Text style={styles.adModalTitle}>{adTitle}</Text>
              <View style={styles.adVideoBox}>
                <Text style={styles.adPlayIcon}>▶️</Text>
                <Text style={styles.adVideoSub}>
                  {adCountdown > 0
                    ? `جاري عرض الفيديو... ${adCountdown}ث`
                    : 'اكتمل الفيديو'}
                </Text>
                <Text style={styles.adUnitText}>{adUnitId}</Text>
              </View>

              <View style={styles.adActionsRow}>
                <TouchableOpacity
                  style={styles.adCloseBtn}
                  onPress={() => {
                    setAdModalVisible(false);
                    setPendingAdAction(null);
                  }}
                >
                  <Text style={styles.adCloseText}>إغلاق</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.adClaimBtn,
                    adCountdown > 0 && { backgroundColor: '#9E9382' },
                  ]}
                  disabled={adCountdown > 0}
                  onPress={handleFinishAd}
                >
                  <Text style={styles.adClaimText}>
                    {adCountdown > 0 ? `${adCountdown}ث` : 'استلام المكافأة'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5EBD5',
  },
  appContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#F5EBD5',
  },
  leftBorderDecor: {
    width: 22,
    height: '100%',
    backgroundColor: '#FAF1DD',
    borderRightWidth: 1.5,
    borderRightColor: '#DCC395',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightBorderDecor: {
    width: 22,
    height: '100%',
    backgroundColor: '#FAF1DD',
    borderLeftWidth: 1.5,
    borderLeftColor: '#DCC395',
    justifyContent: 'center',
    alignItems: 'center',
  },
  zelligeBorder: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 10,
  },
  tileDot: {
    width: 11,
    height: 11,
    borderRadius: 2,
    transform: [{ rotate: '45deg' }],
    marginVertical: 4,
    borderWidth: 0.8,
    borderColor: '#FFF',
  },
  mainCanvas: {
    flex: 1,
    paddingHorizontal: 10,
    paddingTop: 8,
    paddingBottom: 6,
    justifyContent: 'space-between',
  },
  topStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
    marginBottom: 6,
  },
  levelBadge: {
    backgroundColor: '#FAF3E3',
    borderWidth: 1.5,
    borderColor: '#C59F59',
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 4,
    elevation: 2,
  },
  levelBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#3B2818',
  },
  statPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAF3E3',
    borderWidth: 1.5,
    borderColor: '#C59F59',
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 4,
    gap: 4,
    elevation: 2,
  },
  statIcon: {
    fontSize: 13,
  },
  statNumber: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#3B2818',
  },
  gearButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FAF3E3',
    borderWidth: 1.5,
    borderColor: '#C59F59',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  gearText: {
    fontSize: 14,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 6,
  },
  titleWrapper: {
    alignItems: 'center',
  },
  titleKalimat: {
    fontSize: 34,
    fontWeight: '900',
    color: '#E5A93B',
    textShadowColor: '#5C3B09',
    textShadowOffset: { width: 1.5, height: 1.5 },
    textShadowRadius: 1,
    lineHeight: 38,
  },
  titleMaghribiya: {
    fontSize: 36,
    fontWeight: '900',
    color: '#1E6B54',
    textShadowColor: '#0E382B',
    textShadowOffset: { width: 1.5, height: 1.5 },
    textShadowRadius: 1,
    lineHeight: 40,
    marginTop: -2,
  },
  ribbonWrapper: {
    backgroundColor: '#FFFDF8',
    borderWidth: 1.5,
    borderColor: '#C9B38C',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 3,
    marginTop: 4,
    elevation: 1,
  },
  ribbonText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#3B2818',
  },
  riddleCard: {
    backgroundColor: '#FAF3E6',
    borderWidth: 2,
    borderColor: '#D6BF96',
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 14,
    alignItems: 'center',
    elevation: 2,
    marginBottom: 6,
  },
  archDecorTop: {
    width: '100%',
    height: 8,
    borderBottomWidth: 1.5,
    borderBottomColor: '#D6BF96',
    marginBottom: 6,
  },
  illustrationBox: {
    backgroundColor: '#F3E5CE',
    borderWidth: 1.5,
    borderColor: '#D6BF96',
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 4,
    marginBottom: 8,
  },
  illustrationEmoji: {
    fontSize: 26,
  },
  questionText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2B1B10',
    textAlign: 'center',
    lineHeight: 25,
  },
  answerSlotsRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 8,
  },
  slotBox: {
    width: 44,
    height: 46,
    borderRadius: 10,
    backgroundColor: '#F3E7D3',
    borderWidth: 2,
    borderColor: '#C5AD84',
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotBoxFilled: {
    backgroundColor: '#FFFDF9',
    borderColor: '#8E6B38',
  },
  slotLetter: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2B1B10',
  },
  keyboardContainer: {
    backgroundColor: '#EFE3CE',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#C9B28B',
    padding: 8,
    marginBottom: 8,
  },
  keyboardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 8,
  },
  tileButton: {
    width: '15.2%',
    aspectRatio: 1,
    borderRadius: 8,
    borderBottomWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  tileText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },
  actionButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
    marginBottom: 6,
  },
  actionBtn: {
    flex: 1,
    backgroundColor: '#FFFDF8',
    borderWidth: 1.5,
    borderColor: '#C9B28B',
    borderBottomWidth: 3,
    borderRadius: 12,
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 1,
  },
  btnIcon: {
    fontSize: 16,
    marginBottom: 2,
  },
  btnLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#2B1B10',
    textAlign: 'center',
  },
  btnCost: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#7A541D',
  },
  bottomAdPlaceholder: {
    height: 38,
    backgroundColor: '#FFFDF8',
    borderWidth: 1,
    borderColor: '#C9B28B',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  adPlaceholderText: {
    fontSize: 11,
    color: '#8C7A63',
  },
  adOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  adCard: {
    width: '100%',
    backgroundColor: '#FFFDF8',
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#C59F59',
    padding: 16,
    alignItems: 'center',
  },
  adBadgeText: {
    backgroundColor: '#1F6A55',
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
    marginBottom: 8,
  },
  adModalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2B1B10',
    textAlign: 'center',
    marginBottom: 12,
  },
  adVideoBox: {
    width: '100%',
    backgroundColor: '#EFE3CE',
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#C9B28B',
    paddingVertical: 22,
    paddingHorizontal: 12,
    alignItems: 'center',
    marginBottom: 14,
  },
  adPlayIcon: {
    fontSize: 32,
    marginBottom: 6,
  },
  adVideoSub: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F6A55',
    textAlign: 'center',
    marginBottom: 6,
  },
  adUnitText: {
    fontSize: 10,
    color: '#7A6A53',
    textAlign: 'center',
  },
  adActionsRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
  },
  adCloseBtn: {
    flex: 1,
    backgroundColor: '#E5DAC8',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  adCloseText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#3B2818',
  },
  adClaimBtn: {
    flex: 2,
    backgroundColor: '#1F6A55',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  adClaimText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});
