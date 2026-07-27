import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors, fonts, radius, spacing } from "../../theme";

export default function QuickActions({
  items = [null, null, null, null],
  onEdit,
  onPressItem,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Quick Actions</Text>
        <TouchableOpacity onPress={onEdit}>
          <Text style={styles.edit}>Edit</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        {items.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.slot}
            activeOpacity={0.7}
            onPress={() => onPressItem && onPressItem(index)}
          >
            {item ? item.icon : null}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 15,
    color: colors.textDark,
    fontFamily: fonts.semiBold,
  },
  edit: {
    fontSize: 13,
    color: colors.navActive,
    fontFamily: fonts.semiBold,
  },
  grid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  slot: {
    width: "22%",
    aspectRatio: 1,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
});
