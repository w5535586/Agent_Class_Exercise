export const getConvertUnitTool = {
  type: 'function',
  function: {
    name: 'convert_unit',
    description:
      '進行基本單位換算，目前支援攝氏/華氏、公里/英里、公斤/磅之間的互換。',
    parameters: {
      type: 'object',
      properties: {
        value: {
          type: 'number',
          description: '要換算的數值，例如 25。',
        },
        from_unit: {
          type: 'string',
          description: '原始單位，支援：C、F、km、mile、kg、lb（區分大小寫）。',
        },
        to_unit: {
          type: 'string',
          description: '目標單位，支援：C、F、km、mile、kg、lb（區分大小寫）。',
        },
      },
      required: ['value', 'from_unit', 'to_unit'],
    },
  },
};

function normalizeUnit(unit) {
  const aliases = {
    C: 'C',
    c: 'C',
    '°C': 'C',
    '℃': 'C',
    攝氏: 'C',
    攝氏度: 'C',
    度C: 'C',
    F: 'F',
    f: 'F',
    '°F': 'F',
    '℉': 'F',
    華氏: 'F',
    華氏度: 'F',
    度F: 'F',
    km: 'km',
    公里: 'km',
    千米: 'km',
    mile: 'mile',
    英里: 'mile',
    mi: 'mile',
    kg: 'kg',
    公斤: 'kg',
    千克: 'kg',
    lb: 'lb',
    磅: 'lb',
    lbs: 'lb',
  };

  return aliases[String(unit).trim()] ?? String(unit).trim();
}

export async function convertUnit({ value, from_unit, to_unit }) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return { error: 'value 需要是數字。' };
  }

  from_unit = normalizeUnit(from_unit);
  to_unit = normalizeUnit(to_unit);

  if (from_unit === to_unit) {
    return {
      from_unit,
      to_unit,
      original_value: value,
      converted_value: value,
    };
  }

  let converted;

  // 攝氏 <-> 華氏
  if (from_unit === 'C' && to_unit === 'F') {
    converted = (value * 9) / 5 + 32;
  } else if (from_unit === 'F' && to_unit === 'C') {
    converted = ((value - 32) * 5) / 9;

    // 公里 <-> 英里
  } else if (from_unit === 'km' && to_unit === 'mile') {
    converted = value * 0.621371;
  } else if (from_unit === 'mile' && to_unit === 'km') {
    converted = value / 0.621371;

    // 公斤 <-> 磅
  } else if (from_unit === 'kg' && to_unit === 'lb') {
    converted = value * 2.20462;
  } else if (from_unit === 'lb' && to_unit === 'kg') {
    converted = value / 2.20462;
  }

  if (converted === undefined) {
    return {
      error: `不支援的單位組合：從 ${from_unit} 換算到 ${to_unit}`,
    };
  }

  return {
    from_unit,
    to_unit,
    original_value: value,
    converted_value: converted,
  };
}
