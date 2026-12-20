// The drawings for the "getting ready" screen: the things on an exam desk.
// Drawn with the same pen as the rest of the website (components/sketch).

import { Art, Line, Tint } from "@/components/sketch/Pen";

/** One pencil lying along the x-axis: eraser at 0, tip at `length`. */
export function Pencil({ i, length = 130, fill, transform }) {
  const end = length - 26;
  return (
    <g transform={transform}>
      <Line i={i} t={700} fill={fill} d={`M14 -9C${end * 0.4} -10 ${end * 0.7} -8.6 ${end} -9L${length} 0L${end} 9C${end * 0.6} 8.4 ${end * 0.3} 9.8 14 9Z`} />
      <Line i={i + 2} fill="var(--color-white)" d={`M${end} -9L${length} 0L${end} 9C${end + 4} 6 ${end + 4} 3.6 ${end} 3C${end + 4} 1 ${end + 4} -1.6 ${end} -3C${end + 4} -5 ${end + 3} -7 ${end} -9Z`} />
      <Line i={i + 3} fill="currentColor" d={`M${length - 8} -2.8L${length} 0L${length - 8} 2.8Z`} />
      <Line i={i + 2} fill="var(--color-white)" d="M14 -9L4 -8.6C-1.6 -8 -2 8 4 8.8L14 9Z" />
      <Line i={i + 3} strokeWidth="1.7" d={`M20 -3C${end * 0.5} -3.6 ${end * 0.8} -2.6 ${end - 5} -3M20 3C${end * 0.5} 2.6 ${end * 0.8} 3.6 ${end - 5} 3`} />
    </g>
  );
}

/** Three pencils in a cup. */
export function Pencils() {
  return (
    <Art box="0 0 200 210">
      <Pencil i={0} length={146} fill="var(--color-lilac)" transform="translate(84 172) rotate(-112)" />
      <Pencil i={2} length={158} fill="var(--color-lime)" transform="translate(101 174) rotate(-89)" />
      <Pencil i={4} length={140} fill="var(--color-white)" transform="translate(116 172) rotate(-64)" />
      <Line i={6} t={800} fill="var(--color-white)" d="M56 110C86 114 116 114 146 109C144 138 141 167 137 196C113 200 89 200 65 196C61 168 58 139 56 110Z" />
      <Tint i={10} color="ink" d="M59.5 138C88 142 115 142 142.6 138L140.6 156C115 160 88 160 61.6 156Z" />
    </Art>
  );
}

/** A stack of clean sheets. */
export function Sheets() {
  return (
    <Art box="0 0 200 210">
      <Line i={0} t={700} fill="var(--color-lime)" d="M62 34C94 30 130 26 166 25C170 72 174 122 178 170C142 173 106 177 72 182C69 132 66 82 62 34Z" />
      <Line i={2} t={700} fill="var(--color-sun)" d="M44 26C80 24 116 25 152 27C151 76 150 126 148 176C112 177 76 176 40 174C42 124 43 75 44 26Z" />
      <Line i={4} t={800} fill="var(--color-white)" d="M24 40C56 35 90 30 120 26L146 46C150 94 156 142 161 188C122 193 82 199 44 204C38 150 31 95 24 40Z" />
      <Line i={6} fill="var(--color-white)" d="M120 26C121 34 122 42 124 50C132 49 139 47 146 46" />
    </Art>
  );
}

/** An eraser hard at work, and a sharpener with a curl of shaving. */
export function Eraser() {
  return (
    <Art box="0 0 200 210">
      <g className="sk-rub">
        <Line i={0} t={800} fill="var(--color-white)" d="M22 104C56 88 92 72 127 57C135 54 141 57 144 64L153 86C156 93 153 99 146 102C113 117 80 131 46 145C38 148 32 146 29 138L19 116C17 110 17 107 22 104Z" />
        <Line i={2} fill="var(--color-lilac)" d="M62 86C84 76 106 66 127 57C135 54 141 57 144 64L153 86C156 93 153 99 146 102C124 112 102 121 80 131C75 116 68 101 62 86Z" />
        <Line i={4} strokeWidth="1.8" d="M84 92C98 86 112 80 126 74" />
      </g>
      <Line i={5} strokeWidth="1.9" d="M16 160C20 157 24 161 28 158M40 168C44 164 48 170 53 166M62 154C66 151 69 156 73 153" />
      <Line i={6} t={700} fill="var(--color-sun)" d="M108 146C128 144 148 143 168 144C170 160 171 176 171 192C150 194 130 194 110 193C109 177 108 161 108 146Z" />
      <Line i={8} fill="var(--color-white)" d="M122 152C134 151 146 151 158 152L153 178C145 180 136 180 128 178Z" />
      <Line i={9} d="M140 162A4 4 0 1 1 139.9 162" />
      <Line i={10} t={900} d="M171 160C186 156 192 168 182 173C172 177 170 164 182 162C194 161 198 174 190 182" />
    </Art>
  );
}

/** A phone, sleeping. */
export function Phone() {
  return (
    <Art box="0 0 200 210">
      <g className="sk-nod">
        <Line i={0} t={900} fill="var(--color-white)" d="M40 54C60 47 80 41 100 35C108 33 114 36 117 43C129 81 140 119 151 157C153 165 150 171 142 174C122 181 102 187 82 193C74 195 68 192 65 185C53 147 42 109 31 71C29 63 32 57 40 54Z" />
        <Tint i={5} color="lilac" d="M42 70C64 63 86 56 108 49L138 148C116 155 94 162 72 169Z" />
        <Line i={3} d="M42 70C64 63 86 56 108 49L138 148C116 155 94 162 72 169L42 70Z" />
        <Line i={6} d="M66 110C70 116 77 114 78 106M96 101C100 107 107 105 108 97" />
        <Line i={7} d="M86 128C90 130 95 129 98 124" />
        <Line i={5} d="M108 175L116 172.6" />
      </g>
      <Line i={9} d="M134 46C139 45 144 45 149 45C145 51 140 57 136 63C141 62 146 62 151 62" />
      <Line i={11} d="M160 24C164 23 168 23 172 23C169 28 165 33 162 38C166 37 170 37 174 37" />
      <Line i={13} d="M180 6C183 5.6 186 5.4 189 5.4C187 9 184 12.6 181 16C184 15.6 187 15.4 190 15.4" />
    </Art>
  );
}

export const KIT = { pencils: Pencils, sheets: Sheets, eraser: Eraser, phone: Phone };
