import { StatusBar } from "expo-status-bar";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const colors = {
  background: "#0D1D16",
  surface: "#14281E",
  felt: "#183C2C",
  shadow: "#091710",
  cream: "#F5E8CF",
  muted: "#D0C0A2",
  gold: "#DCB37B",
  line: "#4C4C36",
  walnut: "#7D4D30",
  walnutLight: "#A56D43",
  walnutDark: "#4D2D1E",
  sand: "#CBA873",
  clay: "#A85239",
};

const serif = Platform.select({
  ios: "Georgia",
  android: "serif",
  default: "Georgia",
});

type Side = "ivory" | "oxblood";
type Stack = { side: Side; count: number };
type Quadrant = Readonly<Partial<Record<number, Stack>>>;

// Slots run left to right within each quadrant.
const opening: ReadonlyArray<Quadrant> = [
  { 0: { side: "ivory", count: 5 }, 4: { side: "oxblood", count: 3 } },
  { 0: { side: "oxblood", count: 5 }, 5: { side: "ivory", count: 2 } },
  { 0: { side: "oxblood", count: 5 }, 4: { side: "ivory", count: 3 } },
  { 0: { side: "ivory", count: 5 }, 5: { side: "oxblood", count: 2 } },
];

function Checker({ side, size }: { side: Side; size: number }) {
  const ivory = side === "ivory";

  return (
    <View
      style={[
        styles.checker,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: ivory ? "#E5C18C" : "#73342D",
          borderTopColor: ivory ? "#FFF0CD" : "#BC6B53",
          borderBottomColor: ivory ? "#9A6B3E" : "#3E1716",
        },
      ]}
    >
      <View
        style={[
          styles.checkerRing,
          {
            width: size * 0.7,
            height: size * 0.7,
            borderRadius: size / 2,
            borderColor: ivory ? "#F6DDB2" : "#A35A45",
            backgroundColor: ivory ? "#E1B880" : "#652A25",
          },
        ]}
      />
    </View>
  );
}

function Points({
  stacks,
  fromTop,
  width,
  depth,
}: {
  stacks: Quadrant;
  fromTop: boolean;
  width: number;
  depth: number;
}) {
  const slot = width / 6;
  const size = Math.min(slot - 1.5, (depth - 7) / 5);

  return (
    <View style={styles.points}>
      {Array.from({ length: 6 }, (_, index) => {
        const stack = stacks[index];
        const color = (index % 2 === 0) === fromTop ? colors.sand : colors.clay;

        return (
          <View key={index} style={{ width: slot, height: depth }}>
            <View
              style={[
                styles.point,
                {
                  borderLeftWidth: slot / 2,
                  borderRightWidth: slot / 2,
                  borderTopWidth: depth,
                  borderTopColor: color,
                },
                !fromTop && styles.upwardPoint,
              ]}
            />
            {stack && (
              <View
                style={[
                  styles.stack,
                  fromTop ? styles.topStack : styles.bottomStack,
                ]}
              >
                {Array.from({ length: stack.count }, (_, checker) => (
                  <Checker key={checker} side={stack.side} size={size} />
                ))}
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}

function Board({ width }: { width: number }) {
  const height = Math.round(width * 1.12);
  const frame = Math.round(width * 0.035);
  const bar = Math.round(width * 0.048);
  const innerHeight = height - frame * 2;
  const quadrant = (width - frame * 2 - bar) / 2;
  const depth = Math.round(innerHeight * 0.41);

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel="Backgammon board with checkers in the starting position"
      style={[styles.board, { width, height, padding: frame - 1 }]}
    >
      <View style={styles.boardInside}>
        <View style={[styles.felt, { width: quadrant }]}>
          <Points stacks={opening[0]} fromTop width={quadrant} depth={depth} />
          <Points
            stacks={opening[2]}
            fromTop={false}
            width={quadrant}
            depth={depth}
          />
        </View>
        <View style={[styles.bar, { width: bar }]}>
          <View style={styles.hinge} />
          <View style={styles.hinge} />
        </View>
        <View style={[styles.felt, { width: quadrant }]}>
          <Points stacks={opening[1]} fromTop width={quadrant} depth={depth} />
          <Points
            stacks={opening[3]}
            fromTop={false}
            width={quadrant}
            depth={depth}
          />
        </View>
        <View style={styles.cubeOverlay}>
          <View style={styles.cube}>
            <Text style={styles.cubeText}>64</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

function DiceIcon() {
  return (
    <View style={styles.diceIcon}>
      <View style={[styles.die, styles.firstDie]}>
        <View style={[styles.pip, styles.topRight]} />
        <View style={[styles.pip, styles.centerPip]} />
        <View style={[styles.pip, styles.bottomLeft]} />
      </View>
      <View style={[styles.die, styles.secondDie]}>
        <View style={[styles.pip, styles.topLeft]} />
        <View style={[styles.pip, styles.topRight]} />
        <View style={[styles.pip, styles.bottomLeft]} />
        <View style={[styles.pip, styles.bottomRight]} />
      </View>
    </View>
  );
}

export default function BackgammonScreen() {
  const { width, height } = useWindowDimensions();
  const boardWidth = Math.min(
    width - 32,
    440,
    Math.max(300, (height - 270) / 1.12),
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.screen, { width: boardWidth }]}>
          <View style={styles.header}>
            <View style={styles.iconCircle}>
              <View style={styles.chevron} />
            </View>
            <Text
              accessibilityRole="header"
              adjustsFontSizeToFit
              minimumFontScale={0.75}
              numberOfLines={1}
              style={styles.title}
            >
              Backgammon
            </Text>
            <View style={styles.iconCircle}>
              <View style={styles.menuDots}>
                <View style={styles.menuDot} />
                <View style={styles.menuDot} />
                <View style={styles.menuDot} />
              </View>
            </View>
          </View>

          <View style={styles.match}>
            <View style={styles.identity}>
              <Checker side="oxblood" size={42} />
              <View style={styles.playerText}>
                <Text style={styles.playerName}>Maya</Text>
                <Text style={styles.matchTarget}>First to 5</Text>
              </View>
            </View>
            <Text style={styles.score} accessibilityLabel="Maya 1, you 2">
              1–2
            </Text>
          </View>

          <Board width={boardWidth} />

          <View style={styles.localPlayer}>
            <View style={styles.identity}>
              <Checker side="ivory" size={42} />
              <Text style={styles.playerName}>You</Text>
            </View>
            <View style={styles.turnBadge}>
              <View style={styles.turnDot} />
              <Text style={styles.turnText}>Your turn</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.roll}
            activeOpacity={0.7}
            onPress={() => {}}
          >
            <DiceIcon />
            <Text style={styles.rollText}>Roll dice</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 12,
    paddingBottom: 16,
  },
  screen: { alignItems: "stretch" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  chevron: {
    width: 10,
    height: 10,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: colors.cream,
    transform: [{ rotate: "45deg" }],
    marginLeft: 4,
  },
  menuDots: { flexDirection: "row", gap: 3 },
  menuDot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.cream,
  },
  title: {
    flex: 1,
    marginHorizontal: 8,
    color: colors.cream,
    fontFamily: serif,
    fontSize: 34,
    fontWeight: "700",
    letterSpacing: -0.8,
    textAlign: "center",
  },
  match: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 12,
  },
  identity: { flexDirection: "row", alignItems: "center", gap: 10 },
  playerText: { gap: 1 },
  playerName: {
    color: colors.cream,
    fontFamily: serif,
    fontWeight: "700",
    fontSize: 22,
  },
  matchTarget: { color: colors.muted, fontSize: 12 },
  score: {
    color: colors.cream,
    fontFamily: serif,
    fontSize: 24,
    borderLeftWidth: 1,
    borderColor: colors.line,
    paddingLeft: 14,
    paddingRight: 2,
  },
  board: {
    borderRadius: 17,
    borderWidth: 1,
    backgroundColor: colors.walnut,
    borderColor: colors.walnutLight,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.42,
    shadowRadius: 12,
    elevation: 7,
  },
  boardInside: {
    flex: 1,
    flexDirection: "row",
    borderRadius: 7,
    overflow: "hidden",
    backgroundColor: colors.walnutDark,
  },
  felt: { justifyContent: "space-between", backgroundColor: colors.felt },
  points: { flexDirection: "row" },
  point: {
    width: 0,
    height: 0,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderStyle: "solid",
  },
  upwardPoint: { transform: [{ rotate: "180deg" }] },
  stack: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
    gap: 0.5,
  },
  topStack: { top: 2 },
  bottomStack: { bottom: 2 },
  checker: {
    alignItems: "center",
    justifyContent: "center",
    borderTopWidth: 2,
    borderBottomWidth: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.45,
    shadowRadius: 2,
    elevation: 2,
  },
  checkerRing: { borderWidth: 1 },
  bar: {
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 13,
    backgroundColor: colors.walnutDark,
    borderLeftWidth: 2,
    borderRightWidth: 2,
    borderColor: colors.walnutLight,
  },
  hinge: {
    width: 4,
    height: 26,
    borderRadius: 2,
    backgroundColor: "#AA7B43",
    borderLeftWidth: 1,
    borderLeftColor: colors.gold,
  },
  cubeOverlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  cube: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
    borderTopWidth: 1,
    borderBottomWidth: 2,
    borderTopColor: colors.cream,
    borderBottomColor: "#A27546",
    backgroundColor: "#E5C18C",
  },
  cubeText: {
    color: colors.shadow,
    fontFamily: serif,
    fontSize: 16,
    fontWeight: "700",
  },
  localPlayer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
    marginBottom: 14,
    paddingHorizontal: 3,
  },
  turnBadge: {
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: colors.surface,
  },
  turnDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.gold,
  },
  turnText: { fontSize: 12, fontWeight: "600", color: colors.gold },
  roll: {
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: colors.gold,
    borderRadius: 12,
    borderTopColor: "#F8DCB3",
    borderTopWidth: 1,
    borderBottomColor: "#916238",
    borderBottomWidth: 2,
  },
  rollText: {
    color: colors.shadow,
    fontFamily: serif,
    fontWeight: "700",
    fontSize: 21,
  },
  diceIcon: {
    width: 34,
    height: 25,
    flexDirection: "row",
    alignItems: "center",
  },
  die: {
    width: 16,
    height: 16,
    borderWidth: 1,
    borderColor: colors.shadow,
    borderRadius: 4,
  },
  firstDie: { marginTop: 3, transform: [{ rotate: "-16deg" }] },
  secondDie: {
    marginBottom: 3,
    marginLeft: 2,
    transform: [{ rotate: "16deg" }],
  },
  pip: {
    position: "absolute",
    width: 2,
    height: 2,
    borderRadius: 1,
    backgroundColor: colors.shadow,
  },
  topLeft: { top: 3, left: 3 },
  topRight: { top: 3, right: 3 },
  centerPip: { top: 6, left: 6 },
  bottomLeft: { bottom: 3, left: 3 },
  bottomRight: { bottom: 3, right: 3 },
});
