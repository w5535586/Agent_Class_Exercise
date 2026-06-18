const YOUBIKE_API_URL =
  'https://tcgbusfs.blob.core.windows.net/dotapp/youbike/v2/youbike_immediate.json';

export const getYoubikeByDistrictTool = {
  type: 'function',
  function: {
    name: 'get_youbike_by_district',
    description:
      '查詢台北市指定行政區內可租借的 YouBike 站點。請使用行政區名稱，例如大安區、信義區。',
    parameters: {
      type: 'object',
      properties: {
        district: {
          type: 'string',
          description: '台北市行政區名稱，例如：大安區、信義區',
        },
        min_bikes: {
          type: 'number',
          description: '至少可借車輛數，預設 1',
        },
        limit: {
          type: 'number',
          description: '回傳站點數量上限，預設 5',
        },
      },
      required: ['district'],
    },
  },
};

function normalizeDistrict(district) {
  const name = String(district).trim();

  if (name.endsWith('區')) {
    return name;
  }

  return `${name}區`;
}

function getRentableBikes(station) {
  return Number(station.available_rent_bikes ?? station.sbi ?? 0);
}

function getReturnSlots(station) {
  return Number(station.available_return_bikes ?? station.bemp ?? 0);
}

export async function getYoubikeByDistrict({
  district,
  min_bikes = 1,
  limit = 5,
}) {
  const normalizedDistrict = normalizeDistrict(district);

  const response = await fetch(YOUBIKE_API_URL);
  if (!response.ok) {
    return { error: `YouBike API error: ${response.status}` };
  }

  const stations = await response.json();

  const availableStations = stations
    .filter((station) => {
      const rentableBikes = getRentableBikes(station);
      const isActive = String(station.act ?? '1') !== '0';

      return (
        station.sarea === normalizedDistrict &&
        isActive &&
        rentableBikes >= min_bikes
      );
    })
    .slice(0, limit)
    .map((station) => ({
      station_no: station.sno,
      station_name: station.sna,
      district: station.sarea,
      address: station.ar,
      available_bikes: getRentableBikes(station),
      available_return_slots: getReturnSlots(station),
      updated_at: station.mday ?? station.updateTime,
    }));

  if (availableStations.length === 0) {
    return {
      error: `在 ${normalizedDistrict} 找不到可租借的 YouBike 站點，請確認行政區名稱是否正確（例如大安區、信義區）。`,
    };
  }

  return {
    district: normalizedDistrict,
    count: availableStations.length,
    stations: availableStations,
  };
}
