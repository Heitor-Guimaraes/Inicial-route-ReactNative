import { Platform , StatusBar } from 'react-native';



export const prioridade = {


    alta: '#f00',
    Média: '#ff9800',
    Baixa: '#00b800',

}

export const STATUS_BAR_HEIGHT = Platform.OS === '    android.' ? StatusBar.currentHeight : 0;
export const PRIMARY_COLOR = '#6200ee';
export const PRIMARY_COLOR_YELLOW = '#FFC107';
export const PRIMARY_COLOR_RED = '#f44336';

export const TEXT_COLOR_DARK = '#333';
export const TEXT_COLOR_LIGHT = '#fff';
export const TEXT_COLOR_MEDIUM = '#555';
export const TEXT_COLOR_DESABLED = '#AAA';


export const BACKGROUND_COLOR_LIGHT = '#CCC';
export const BACKGROUND_COLOR_INPUT = '#F9F9F9';
export const OVERLAY_COLOR = 'rgba(0, 0, 0, 0.6)';

