import { getCurrentTimeTool, getCurrentTime } from '../tools/time.js';
import {
  getYoubikeByDistrictTool,
  getYoubikeByDistrict,
} from '../tools/youbike.js';

export const AVAILABLE_TOOLS = {
  get_current_time: getCurrentTime,
  get_youbike_by_district: getYoubikeByDistrict,
};

export const tools = [getCurrentTimeTool, getYoubikeByDistrictTool];
