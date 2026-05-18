import React, { useMemo, useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { Image } from "expo-image";
import { Feather } from "@expo/vector-icons";
import type { MenuItem } from "@/types";
import { computeUnitPrice } from "@/data/menu";
import { formatPrice } from "@/utils/format";
import { QuantityStepper } from "./QuantityStepper";
import { TagPill } from "./TagPill";

type Props = {
  item: MenuItem | null;
  visible: boolean;
  onClose: () => void;
  onConfirm: (payload: {
    itemId: string;
    quantity: number;
    sizeId?: string;
    modifierIds?: string[];
    notes?: string;
  }) => void;
};

export function ItemDetailsSheet({ item, visible, onClose, onConfirm }: Props) {
  const [quantity, setQuantity] = useState(1);
  const [sizeId, setSizeId] = useState<string | undefined>(undefined);
  const [modifierIds, setModifierIds] = useState<Set<string>>(new Set());
  const [notes, setNotes] = useState("");

  React.useEffect(() => {
    if (item) {
      setQuantity(1);
      setSizeId(item.sizes?.[0]?.id);
      setModifierIds(new Set());
      setNotes("");
    }
  }, [item]);

  const unitPrice = useMemo(() => {
    if (!item) return 0;
    return computeUnitPrice(item, sizeId, Array.from(modifierIds));
  }, [item, sizeId, modifierIds]);

  const toggleModifier = (id: string) => {
    setModifierIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  if (!item) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable onPress={onClose} className="flex-1 bg-black/40 justify-end">
        <Pressable
          onPress={(e) => e.stopPropagation()}
          className="bg-cream-50 rounded-t-plate overflow-hidden"
          style={{ maxHeight: "92%" }}
        >
          <View className="relative">
            <Image
              source={{ uri: item.imageUrl }}
              style={{ width: "100%", height: 220 }}
              contentFit="cover"
              transition={300}
            />
            <Pressable
              onPress={onClose}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/40 items-center justify-center"
              accessibilityLabel="Close"
            >
              <Feather name="x" size={20} color="#FBF8F3" />
            </Pressable>
            {item.tags && item.tags.length > 0 && (
              <View className="absolute bottom-3 left-3 flex-row gap-1.5">
                {item.tags.slice(0, 3).map((tag) => (
                  <TagPill key={tag} tag={tag} />
                ))}
              </View>
            )}
          </View>
          <ScrollView
            contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 }}
          >
            <Text className="font-display text-2xl text-ink-900">
              {item.name}
            </Text>
            <Text className="font-body text-[14px] text-ink-500 mt-1.5 leading-5">
              {item.description}
            </Text>
            <Text className="font-sans text-forest-700 mt-2">
              {formatPrice(item.price)}
            </Text>

            {item.sizes && item.sizes.length > 0 && (
              <View className="mt-5">
                <Text className="font-display text-sm text-ink-700 mb-2 uppercase tracking-wide">
                  Size
                </Text>
                <View className="flex-row flex-wrap gap-2">
                  {item.sizes.map((size) => {
                    const isActive = size.id === sizeId;
                    return (
                      <Pressable
                        key={size.id}
                        onPress={() => setSizeId(size.id)}
                        className={`px-4 py-2 rounded-full border ${
                          isActive
                            ? "bg-forest-700 border-forest-700"
                            : "bg-white border-cream-200 active:bg-cream-100"
                        }`}
                      >
                        <Text
                          className={`font-sans text-sm ${
                            isActive ? "text-cream-50" : "text-forest-700"
                          }`}
                        >
                          {size.label}
                          {size.priceDelta > 0
                            ? ` (+${formatPrice(size.priceDelta)})`
                            : ""}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            )}

            {item.modifiers && item.modifiers.length > 0 && (
              <View className="mt-5">
                <Text className="font-display text-sm text-ink-700 mb-2 uppercase tracking-wide">
                  Make it yours
                </Text>
                <View className="gap-2">
                  {item.modifiers.map((mod) => {
                    const isActive = modifierIds.has(mod.id);
                    return (
                      <Pressable
                        key={mod.id}
                        onPress={() => toggleModifier(mod.id)}
                        className={`flex-row items-center justify-between px-4 py-3 rounded-2xl border ${
                          isActive
                            ? "bg-forest-700/8 border-forest-700"
                            : "bg-white border-cream-200 active:bg-cream-100"
                        }`}
                      >
                        <View className="flex-row items-center gap-3">
                          <View
                            className={`w-5 h-5 rounded-md border-2 items-center justify-center ${
                              isActive
                                ? "border-forest-700 bg-forest-700"
                                : "border-cream-200"
                            }`}
                          >
                            {isActive && (
                              <Feather name="check" size={12} color="#FBF8F3" />
                            )}
                          </View>
                          <Text className="font-body text-[15px] text-ink-900">
                            {mod.label}
                          </Text>
                        </View>
                        {mod.priceDelta > 0 && (
                          <Text className="font-sans text-sm text-ink-500">
                            +{formatPrice(mod.priceDelta)}
                          </Text>
                        )}
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            )}

            <View className="mt-5">
              <Text className="font-display text-sm text-ink-700 mb-2 uppercase tracking-wide">
                Special instructions
              </Text>
              <TextInput
                value={notes}
                onChangeText={setNotes}
                placeholder="e.g. no ice, dressing on the side"
                placeholderTextColor="#A29A91"
                className="bg-white border border-cream-200 rounded-2xl px-4 py-3 font-body text-[15px] text-ink-900"
                style={{ outlineWidth: 0 } as never}
              />
            </View>

            <View className="mt-6 flex-row items-center gap-4">
              <QuantityStepper
                value={quantity}
                onDecrement={() => setQuantity((q) => Math.max(1, q - 1))}
                onIncrement={() => setQuantity((q) => Math.min(20, q + 1))}
                minValue={1}
              />
              <Pressable
                onPress={() =>
                  onConfirm({
                    itemId: item.id,
                    quantity,
                    sizeId,
                    modifierIds: Array.from(modifierIds),
                    notes: notes.trim() || undefined,
                  })
                }
                className="flex-1 bg-forest-700 active:bg-forest-800 rounded-full py-3 items-center justify-center"
              >
                <Text className="font-display text-cream-50 text-base">
                  Add {quantity} · {formatPrice(unitPrice * quantity)}
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
