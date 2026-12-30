// import { Ionicons } from "@expo/vector-icons";
// import { useEffect,  useMemo, useState } from "react";
// import {
//   ScrollView,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import BackgroundImage from "../../src/components/BackgroundImage";
// import IslandCard from "../../src/components/IslandCard";
// import { getCategories, getQuotes, getTags } from "../../src/constants/quotes";
// import { useLanguage } from "../../src/context/LanguageContext";
// import { useSafeAreaInsets } from "react-native-safe-area-context";
// import { useTheme } from "../../src/context/ThemeContext";

// const getSituationAdvice = (t: any) => ({
//   lowIncome: {
//     title: t.wisdom.lowIncomeTitle,
//     advice: [
//       t.wisdom.lowIncomeAdvice1,
//       t.wisdom.lowIncomeAdvice2,
//       t.wisdom.lowIncomeAdvice3,
//       t.wisdom.lowIncomeAdvice4,
//       t.wisdom.lowIncomeAdvice5,
//     ],
//     icon: "trending-down",
//   },
//   highIncome: {
//     title: t.wisdom.highIncomeTitle,
//     advice: [
//       t.wisdom.highIncomeAdvice1,
//       t.wisdom.highIncomeAdvice2,
//       t.wisdom.highIncomeAdvice3,
//       t.wisdom.highIncomeAdvice4,
//       t.wisdom.highIncomeAdvice5,
//     ],
//     icon: "trending-up",
//   },
//   investment: {
//     title: t.wisdom.investmentTitle,
//     advice: [
//       t.wisdom.investmentAdvice1,
//       t.wisdom.investmentAdvice2,
//       t.wisdom.investmentAdvice3,
//       t.wisdom.investmentAdvice4,
//       t.wisdom.investmentAdvice5,
//     ],
//     icon: "stats-chart",
//   },
//   mindset: {
//     title: t.wisdom.mindsetTitle,
//     advice: [
//       t.wisdom.mindsetAdvice1,
//       t.wisdom.mindsetAdvice2,
//       t.wisdom.mindsetAdvice3,
//       t.wisdom.mindsetAdvice4,
//       t.wisdom.mindsetAdvice5,
//     ],
//     icon: "bulb",
//   },
// });

// const AdviceCard = ({ advice, colors }: { advice: any; colors: any }) => (
//   <IslandCard compact style={styles.adviceCardWrapper}>
//     <TouchableOpacity style={styles.adviceCard} onPress={() => {}}>
//       <Ionicons name={advice.icon as any} size={28} color={colors.primary} />
//       <Text style={[styles.adviceTitle, { color: colors.text }]}>
//         {advice.title}
//       </Text>
//       <View style={styles.adviceList}>
//         {advice.advice.slice(0, 3).map((item: string, i: number) => (
//           <Text
//             key={i}
//             style={[styles.adviceText, { color: colors.textLight }]}
//           >
//             • {item}
//           </Text>
//         ))}
//       </View>
//     </TouchableOpacity>
//   </IslandCard>
// );

// import SwipeTabs from "../../src/components/SwipeTabs";

// export default function WisdomView() {
//   const insets = useSafeAreaInsets();
//   const bottomPad = Math.max(insets.bottom, 16) + 96;
//   const { colors } = useTheme();
//   const { t, language } = useLanguage();
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [selectedTag, setSelectedTag] = useState<string | null>(null);
//   useEffect(() => { setSelectedCategory("all"); setSelectedTag(null); }, [language]);

//   const quotes = useMemo(() => getQuotes(t), [t]);
//   const categories = useMemo(() => getCategories(t), [t]);
//   const tags = useMemo(() => getTags(t), [t]);
//   const situationAdvice = useMemo(() => getSituationAdvice(t), [t]);

//   const filteredQuotes = quotes.filter((quote) => {
//     if (selectedCategory !== "all" && quote.category !== selectedCategory)
//       return false;
//     if (selectedTag && !quote.tags.includes(selectedTag)) return false;
//     return true;
//   });

//   return (
//     <SwipeTabs>
//     <BackgroundImage
//       imageTheme="wisdom"
//       opacity={0.7}
//       blurRadius={6}
//       overlayColor="#000000"
//       overlayOpacity={0.4}
//     >
//       <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
//         {/* Header */}
//         <View style={styles.titleContainer}>
//           <Text
//             style={{
//               fontFamily: "FrenchScript",
//               fontSize: 40,
//               color: colors.text,
//               textAlign: "center",
//             }}
//           >
//             {t.wisdom.title}
//           </Text>
//         </View>

//         <IslandCard paddingBottom={2}>
//           <Text style={[styles.headerSubtitle, { color: colors.textLight }]}>
//             {t.wisdom.subtitle}
//           </Text>
//         </IslandCard>

//         {/* Conseils par situation */}
//         <View style={styles.sectionHeader}>
//           <Ionicons name="bulb" size={20} color={colors.primary} />
//           <Text style={[styles.sectionTitle, { color: colors.text }]}>
//             {t.wisdom.adviceBySituation}
//           </Text>
//         </View>

//         <ScrollView
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           style={styles.adviceScroll}
//           contentContainerStyle={styles.adviceScrollContent}
//         >
//           <AdviceCard advice={situationAdvice.lowIncome} colors={colors} />
//           <AdviceCard advice={situationAdvice.highIncome} colors={colors} />
//           <AdviceCard advice={situationAdvice.investment} colors={colors} />
//           <AdviceCard advice={situationAdvice.mindset} colors={colors} />
//         </ScrollView>

//         {/* Catégories */}
//         <ScrollView
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           style={styles.categoriesScroll}
//         >
//           {categories.map((cat) => (
//             <TouchableOpacity
//               key={cat.id}
//               style={[
//                 styles.categoryChip,
//                 selectedCategory === cat.id && {
//                   backgroundColor: colors.primary,
//                 },
//               ]}
//               onPress={() => setSelectedCategory(cat.id)}
//             >
//               <Ionicons
//                 name={cat.icon as any}
//                 size={16}
//                 color={selectedCategory === cat.id ? "#000000" : colors.text}
//               />
//               <Text
//                 style={[
//                   styles.categoryChipText,
//                   {
//                     color:
//                       selectedCategory === cat.id ? "#000000" : colors.text,
//                   },
//                 ]}
//               >
//                 {cat.name}
//               </Text>
//             </TouchableOpacity>
//           ))}
//         </ScrollView>

//         {/* Tags */}
//         <IslandCard paddingBottom={1}>
//           <View style={styles.tagsContainer}>
//             {tags.map((tag) => (
//               <TouchableOpacity
//                 key={tag}
//                 style={[
//                   styles.tagChip,
//                   selectedTag === tag && {
//                     backgroundColor: colors.primary + "20",
//                   },
//                 ]}
//                 onPress={() => setSelectedTag(selectedTag === tag ? null : tag)}
//               >
//                 <Text
//                   style={[
//                     styles.tagText,
//                     {
//                       color:
//                         selectedTag === tag ? colors.primary : colors.textLight,
//                     },
//                   ]}
//                 >
//                   #{tag}
//                 </Text>
//               </TouchableOpacity>
//             ))}
//           </View>
//         </IslandCard>

//         {/* Liste des citations */}
//         {filteredQuotes.map((item) => (
//           <IslandCard key={item.id} style={styles.card}>
//             <View style={styles.row}>
//               <Ionicons
//                 name={item.icon as any}
//                 size={20}
//                 color={colors.primary}
//               />
//               <Text style={[styles.category, { color: colors.primary }]}>
//                 {item.category}
//               </Text>
//             </View>
//             <Text style={[styles.quoteText, { color: colors.text }]}>
//               {`"${item.text}"`}
//             </Text>
//             <Text style={[styles.author, { color: colors.textLight }]}>
//               — {item.author}
//             </Text>
//             <View style={styles.tagRow}>
//               {item.tags.map((tag) => (
//                 <TouchableOpacity
//                   key={tag}
//                   style={styles.quoteTag}
//                   onPress={() =>
//                     setSelectedTag(selectedTag === tag ? null : tag)
//                   }
//                 >
//                   <Text
//                     style={[styles.quoteTagText, { color: colors.textLight }]}
//                   >
//                     #{tag}
//                   </Text>
//                 </TouchableOpacity>
//               ))}
//             </View>
//           </IslandCard>
//         ))}

//         {filteredQuotes.length === 0 && (
//           <IslandCard noPadding style={styles.tagIslandCard}>
//             <Text style={[styles.emptyText, { color: colors.textLight }]}>
//               {t.wisdom.noQuotesFound}
//             </Text>
//           </IslandCard>
//         )}
//       </ScrollView>
//     </BackgroundImage>
//     </SwipeTabs>
//   );
// }

// const styles = StyleSheet.create({
//   container: { padding: 20, paddingTop: 60, paddingBottom: 40 },
//   headerTitle: { fontSize: 32, fontWeight: "bold", marginBottom: 8 },
//   headerSubtitle: {
//     fontSize: 14,
//     marginBottom: 24,
//     marginHorizontal: 16,
//     textAlign: "center",
//   },
//   sectionHeader: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 8,
//     marginBottom: 12,
//     marginTop: 8,
//     paddingHorizontal: 16,
//   },
//   sectionTitle: { fontSize: 18, fontWeight: "600" },
//   adviceScroll: { flexDirection: "row", marginBottom: 24 },
//   adviceCard: { width: 280, padding: 16, borderRadius: 16, marginRight: 12 },
//   adviceTitle: {
//     fontSize: 16,
//     fontWeight: "600",
//     marginTop: 8,
//     marginBottom: 12,
//   },
//   adviceText: { fontSize: 13, marginBottom: 6, lineHeight: 18 },
//   categoriesScroll: { flexDirection: "row", marginBottom: 16, paddingHorizontal: 16 },
//   categoryChip: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingHorizontal: 14,
//     paddingVertical: 8,
//     borderRadius: 20,
//     marginRight: 8,
//     gap: 6,
//   },
//   titleContainer: {
//     alignItems: "center",
//     marginBottom: 16,
//     paddingHorizontal: 16,
//     paddingTop: 80,
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: "bold",
//   },
//   categoryChipText: { fontSize: 14, fontWeight: "500" },
//   tagsContainer: { flexDirection: "row", flexWrap: "wrap", marginBottom: 20 },
//   tagChip: {
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 16,
//     marginRight: 8,
//     marginBottom: 8,
//   },
//   tagText: { fontSize: 12 },
//   card: { marginBottom: 15, padding: 20, marginHorizontal: 16 },
//   row: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
//   category: {
//     marginLeft: 8,
//     fontWeight: "600",
//     fontSize: 12,
//     textTransform: "uppercase",
//   },
//   quoteText: { fontSize: 18, fontStyle: "italic", lineHeight: 26 },
//   author: { marginTop: 12, textAlign: "right", fontWeight: "bold" },
//   tagRow: { flexDirection: "row", flexWrap: "wrap", marginTop: 12 },
//   quoteTag: {
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 12,
//     marginRight: 6,
//   },
//   quoteTagText: { fontSize: 10 },
//   emptyCard: { padding: 40, alignItems: "center" },
//   emptyText: { fontSize: 16 },
//   tagIslandCard: {
//     borderRadius: 10,
//     overflow: "hidden",
//     marginHorizontal: 16,
//   },
//   tagsCard: {
//     paddingVertical: 1,
//     paddingHorizontal: 12,
//   },
//   adviceScrollContent: {
//     paddingHorizontal: 16,
//   },
//   adviceCardWrapper: {
//     marginRight: 12,
//     width: 280,
//   },
//   adviceList: {
//     gap: 6,
//   },
// });

import { Ionicons } from "@expo/vector-icons";
import { useEffect, useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackgroundImage from "../../src/components/BackgroundImage";
import IslandCard from "../../src/components/IslandCard";
import SwipeTabs from "../../src/components/SwipeTabs";
import { getCategories, getQuotes, getTags } from "../../src/constants/quotes";
import { useLanguage } from "../../src/context/LanguageContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../../src/context/ThemeContext";

const getSituationAdvice = (t: any) => ({
  lowIncome: {
    title: t.wisdom.lowIncomeTitle,
    advice: [
      t.wisdom.lowIncomeAdvice1,
      t.wisdom.lowIncomeAdvice2,
      t.wisdom.lowIncomeAdvice3,
      t.wisdom.lowIncomeAdvice4,
      t.wisdom.lowIncomeAdvice5,
    ],
    icon: "trending-down",
  },
  highIncome: {
    title: t.wisdom.highIncomeTitle,
    advice: [
      t.wisdom.highIncomeAdvice1,
      t.wisdom.highIncomeAdvice2,
      t.wisdom.highIncomeAdvice3,
      t.wisdom.highIncomeAdvice4,
      t.wisdom.highIncomeAdvice5,
    ],
    icon: "trending-up",
  },
  investment: {
    title: t.wisdom.investmentTitle,
    advice: [
      t.wisdom.investmentAdvice1,
      t.wisdom.investmentAdvice2,
      t.wisdom.investmentAdvice3,
      t.wisdom.investmentAdvice4,
      t.wisdom.investmentAdvice5,
    ],
    icon: "stats-chart",
  },
  mindset: {
    title: t.wisdom.mindsetTitle,
    advice: [
      t.wisdom.mindsetAdvice1,
      t.wisdom.mindsetAdvice2,
      t.wisdom.mindsetAdvice3,
      t.wisdom.mindsetAdvice4,
      t.wisdom.mindsetAdvice5,
    ],
    icon: "bulb",
  },
});

const AdviceCard = ({ advice, colors }: { advice: any; colors: any }) => (
  <IslandCard compact style={styles.adviceCardWrapper}>
    <View style={styles.adviceCard}>
      <Ionicons name={advice.icon as any} size={28} color={colors.primary} />
      <Text style={[styles.adviceTitle, { color: colors.text }]}>
        {advice.title}
      </Text>
      <View style={styles.adviceList}>
        {advice.advice.slice(0, 3).map((item: string, i: number) => (
          <Text
            key={i}
            style={[styles.adviceText, { color: colors.textLight }]}
          >
            • {item}
          </Text>
        ))}
      </View>
    </View>
  </IslandCard>
);

export default function WisdomView() {
  const insets = useSafeAreaInsets();
  const bottomPad = Math.max(insets.bottom, 16) + 96;
  const { colors } = useTheme();
  const { t, language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  useEffect(() => {
    setSelectedCategory("all");
    setSelectedTag(null);
  }, [language]);

  const quotes = useMemo(() => getQuotes(t), [t]);
  const categories = useMemo(() => getCategories(t), [t]);
  const tags = useMemo(() => getTags(t), [t]);
  const situationAdvice = useMemo(() => getSituationAdvice(t), [t]);

  const filteredQuotes = quotes.filter((quote) => {
    if (selectedCategory !== "all" && quote.category !== selectedCategory)
      return false;
    if (selectedTag && !quote.tags.includes(selectedTag)) return false;
    return true;
  });

  return (
    <SwipeTabs>
      <BackgroundImage
        imageTheme="wisdom"
        opacity={0.7}
        blurRadius={6}
        overlayColor="#000000"
        overlayOpacity={0.4}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: bottomPad }}
        >
          {/* Header */}
          <View style={styles.titleContainer}>
            <Text
              style={{
                fontFamily: "FrenchScript",
                fontSize: 40,
                color: colors.text,
                textAlign: "center",
              }}
            >
              {t.wisdom.title}
            </Text>
          </View>

          <IslandCard paddingBottom={2}>
            <Text style={[styles.headerSubtitle, { color: colors.textLight }]}>
              {t.wisdom.subtitle}
            </Text>
          </IslandCard>

          {/* Conseils par situation */}
          <View style={styles.sectionHeader}>
            <Ionicons name="bulb" size={20} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              {t.wisdom.adviceBySituation}
            </Text>
          </View>

          <ScrollView
            horizontal
            nestedScrollEnabled
            showsHorizontalScrollIndicator={false}
            style={styles.adviceScroll}
            contentContainerStyle={styles.adviceScrollContent}
          >
            <AdviceCard advice={situationAdvice.lowIncome} colors={colors} />
            <AdviceCard advice={situationAdvice.highIncome} colors={colors} />
            <AdviceCard advice={situationAdvice.investment} colors={colors} />
            <AdviceCard advice={situationAdvice.mindset} colors={colors} />
          </ScrollView>

          {/* Catégories */}
          <ScrollView
            horizontal
            nestedScrollEnabled
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesScroll}
          >
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryChip,
                  selectedCategory === cat.id && {
                    backgroundColor: colors.primary,
                  },
                ]}
                onPress={() => setSelectedCategory(cat.id)}
              >
                <Ionicons
                  name={cat.icon as any}
                  size={16}
                  color={selectedCategory === cat.id ? "#000000" : colors.text}
                />
                <Text
                  style={[
                    styles.categoryChipText,
                    {
                      color:
                        selectedCategory === cat.id ? "#000000" : colors.text,
                    },
                  ]}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Tags */}
          <IslandCard paddingBottom={1}>
            <View style={styles.tagsContainer}>
              {tags.map((tag) => (
                <TouchableOpacity
                  key={tag}
                  style={[
                    styles.tagChip,
                    selectedTag === tag && {
                      backgroundColor: colors.primary + "20",
                    },
                  ]}
                  onPress={() =>
                    setSelectedTag(selectedTag === tag ? null : tag)
                  }
                >
                  <Text
                    style={[
                      styles.tagText,
                      {
                        color:
                          selectedTag === tag
                            ? colors.primary
                            : colors.textLight,
                      },
                    ]}
                  >
                    #{tag}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </IslandCard>

          {/* Liste des citations */}
          {filteredQuotes.map((item) => (
            <IslandCard key={item.id} style={styles.card}>
              <View style={styles.row}>
                <Ionicons
                  name={item.icon as any}
                  size={20}
                  color={colors.primary}
                />
                <Text style={[styles.category, { color: colors.primary }]}>
                  {item.category}
                </Text>
              </View>
              <Text style={[styles.quoteText, { color: colors.text }]}>
                {`"${item.text}"`}
              </Text>
              <Text style={[styles.author, { color: colors.textLight }]}>
                — {item.author}
              </Text>
              <View style={styles.tagRow}>
                {item.tags.map((tag) => (
                  <TouchableOpacity
                    key={tag}
                    style={styles.quoteTag}
                    onPress={() =>
                      setSelectedTag(selectedTag === tag ? null : tag)
                    }
                  >
                    <Text
                      style={[styles.quoteTagText, { color: colors.textLight }]}
                    >
                      #{tag}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </IslandCard>
          ))}

          {filteredQuotes.length === 0 && (
            <IslandCard noPadding style={styles.tagIslandCard}>
              <Text style={[styles.emptyText, { color: colors.textLight }]}>
                {t.wisdom.noQuotesFound}
              </Text>
            </IslandCard>
          )}
        </ScrollView>
      </BackgroundImage>
    </SwipeTabs>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingTop: 60, paddingBottom: 40 },
  headerTitle: { fontSize: 32, fontWeight: "bold", marginBottom: 8 },
  headerSubtitle: {
    fontSize: 14,
    marginBottom: 24,
    marginHorizontal: 16,
    textAlign: "center",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
    marginTop: 8,
    paddingHorizontal: 16,
  },
  sectionTitle: { fontSize: 18, fontWeight: "600" },
  adviceScroll: { flexDirection: "row", marginBottom: 24 },
  adviceCard: { width: 280, padding: 16, borderRadius: 16, marginRight: 12 },
  adviceTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 8,
    marginBottom: 12,
  },
  adviceText: { fontSize: 13, marginBottom: 6, lineHeight: 18 },
  categoriesScroll: {
    flexDirection: "row",
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    gap: 6,
  },
  titleContainer: {
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingTop: 80,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  categoryChipText: { fontSize: 14, fontWeight: "500" },
  tagsContainer: { flexDirection: "row", flexWrap: "wrap", marginBottom: 20 },
  tagChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: { fontSize: 12 },
  card: { marginBottom: 15, padding: 20, marginHorizontal: 16 },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  category: {
    marginLeft: 8,
    fontWeight: "600",
    fontSize: 12,
    textTransform: "uppercase",
  },
  quoteText: { fontSize: 18, fontStyle: "italic", lineHeight: 26 },
  author: { marginTop: 12, textAlign: "right", fontWeight: "bold" },
  tagRow: { flexDirection: "row", flexWrap: "wrap", marginTop: 12 },
  quoteTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
  },
  quoteTagText: { fontSize: 10 },
  emptyCard: { padding: 40, alignItems: "center" },
  emptyText: { fontSize: 16 },
  tagIslandCard: {
    borderRadius: 10,
    overflow: "hidden",
    marginHorizontal: 16,
  },
  tagsCard: {
    paddingVertical: 1,
    paddingHorizontal: 12,
  },
  adviceScrollContent: {
    paddingHorizontal: 16,
  },
  adviceCardWrapper: {
    marginRight: 12,
    width: 280,
  },
  adviceList: {
    gap: 6,
  },
});
