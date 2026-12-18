"use client";

import {
  ArrowRight,
  CaretDown,
  CheckCircle,
  ClipboardText,
  Compass,
  EyeSlash,
  GasPump,
  Headset,
  IdentificationCard,
  List,
  Megaphone,
  Notebook,
  PhoneCall,
  Plus,
  Signpost,
  Student,
  TrafficCone,
  X,
} from "@phosphor-icons/react";
import type { IconProps } from "@phosphor-icons/react";

type P = IconProps;

export function IconArrow(props: P) {
  return <ArrowRight weight="bold" aria-hidden {...props} />;
}
export function IconCaret(props: P) {
  return <CaretDown weight="bold" aria-hidden {...props} />;
}
export function IconCheck(props: P) {
  return <CheckCircle weight="regular" aria-hidden {...props} />;
}
export function IconPlus(props: P) {
  return <Plus weight="bold" aria-hidden {...props} />;
}
export function IconMenu(props: P) {
  return <List weight="bold" aria-hidden {...props} />;
}
export function IconClose(props: P) {
  return <X weight="bold" aria-hidden {...props} />;
}
export function IconPhone(props: P) {
  return <PhoneCall weight="duotone" aria-hidden {...props} />;
}
export function IconNotebook(props: P) {
  return <Notebook weight="duotone" aria-hidden {...props} />;
}
export function IconEye(props: P) {
  return <EyeSlash weight="duotone" aria-hidden {...props} />;
}
export function IconCone(props: P) {
  return <TrafficCone weight="duotone" aria-hidden {...props} />;
}
export function IconClipboard(props: P) {
  return <ClipboardText weight="duotone" aria-hidden {...props} />;
}
export function IconFuel(props: P) {
  return <GasPump weight="duotone" aria-hidden {...props} />;
}
export function IconSignpost(props: P) {
  return <Signpost weight="duotone" aria-hidden {...props} />;
}
export function IconCompass(props: P) {
  return <Compass weight="duotone" aria-hidden {...props} />;
}
export function IconStudent(props: P) {
  return <Student weight="duotone" aria-hidden {...props} />;
}
export function IconId(props: P) {
  return <IdentificationCard weight="duotone" aria-hidden {...props} />;
}
export function IconMegaphone(props: P) {
  return <Megaphone weight="duotone" aria-hidden {...props} />;
}
export function IconHeadset(props: P) {
  return <Headset weight="duotone" aria-hidden {...props} />;
}
