import { WaterIcon } from '../assets/icons/WaterIcon';
import { MeterType } from '../assets/icons/FireIcon';
import { ElectroIcon } from '../assets/icons/ElectroIcon';

export const METER_TYPE_MAP: Record<string, string> = {
    'ColdWaterAreaMeter': 'ХВС',
    'HotWaterAreaMeter': 'ГВС',
    'ElectricityAreaMeter': 'ЭВС',
};

export const METER_ICON_MAP = {
    'ColdWaterAreaMeter': WaterIcon,
    'HotWaterAreaMeter': MeterType,
    'ElectricityAreaMeter': ElectroIcon,
} as const;

export const formatBoolean = (
    value: boolean | null | undefined
): string => {
    if (value === true) return 'Да';
    if (value === false) return 'Нет';
    return 'Неизвестно';
};

export const formatAddress = (
    streetAddress: string | null | undefined,
    apartmentNumber: string | null | undefined
): string => {
    if (!streetAddress) return 'Загрузка...';
    if (apartmentNumber) return `${streetAddress}, кв. ${apartmentNumber}`;
    return streetAddress;
};

