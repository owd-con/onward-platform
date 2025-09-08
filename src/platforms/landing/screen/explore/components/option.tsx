import { IconPlane, IconShipFill, IconShippingFast } from "@/assets/icons";
import { MdHdrAuto } from "react-icons/md";

export const imoClass = [
  {
    id: 1,
    label_en: "Explosives",
    label_id: "Bahan Peledak",
    value: "explosives",
  },
  {
    id: 2,
    label_en: "Gases",
    label_id: "Gas",
    value: "gases",
  },
  {
    id: 3,
    label_en: "Flammable liquids",
    label_id: "Cairan Mudah Terbakar",
    value: "flammable_liquids",
  },
  {
    id: 4,
    label_en:
      "Flammable solids; substances liable to spontaneous combustion; substances which, on contact with water, emit flammable gases",
    label_id:
      "Padatan Mudah Terbakar; Zat yang Mudah Menyala Sendiri; Zat yang Bila Kontak dengan Air Mengeluarkan Gas Mudah Terbakar",
    value: "flammable_solids",
  },
  {
    id: 5,
    label_en: "Oxidizing substances and organic peroxides",
    label_id: "Zat Pengoksidasi dan Peroksida Organik",
    value: "oxidizers_peroxides",
  },
  {
    id: 6,
    label_en: "Toxic and infectious substances",
    label_id: "Zat Beracun dan Infeksius",
    value: "toxic_infectious",
  },
  {
    id: 7,
    label_en: "Radioactive material",
    label_id: "Bahan Radioaktif",
    value: "radioactive",
  },
  {
    id: 8,
    label_en: "Corrosives",
    label_id: "Zat Korosif",
    value: "corrosives",
  },
  {
    id: 9,
    label_en: "Miscellaneous dangerous substances and articles",
    label_id: "Bahan dan Barang Berbahaya Lainnya",
    value: "misc_dangerous",
  },
];

export const categoryOptions = [
  { label: "Hazardous Cargo", value: "hazardous" },
  { label: "Perishable Cargo", value: "perishable" },
  { label: "Oversized Cargo", value: "oversized" },
  { label: "Liquid Cargo", value: "liquid" },
];

export const serviceOptions = [
  {
    label: "Automatic",
    value: "Automatic",
    icon: <MdHdrAuto className="h-5 w-5" />,
  },
  {
    label: "ROAD",
    value: "ROAD",
    icon: <IconShippingFast className="h-5 w-5" />,
  },
  { label: "SEA", value: "SEA", icon: <IconShipFill className="h-5 w-5" /> },
  { label: "AIR", value: "AIR", icon: <IconPlane className="h-5 w-5" /> },
];
