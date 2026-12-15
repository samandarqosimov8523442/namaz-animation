import {Config} from '@remotion/cli/config';
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setColorSpace('bt709');
Config.setOverwriteOutput(true);
Config.setCodec('h264');
// Kuchli PC: GPU (ANGLE) va imkon bo'lsa apparat kodlash
Config.setChromiumOpenGlRenderer('swangle');
Config.setHardwareAcceleration('disable');
