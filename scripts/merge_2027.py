import json
from copy import deepcopy
from pathlib import Path
from openpyxl import load_workbook

SOURCE = Path('/home/ubuntu/upload/Cycling_Preseason_2027.xlsx')
TARGET = Path('/home/ubuntu/cycling-dashboard/client/src/lib/realAthleteData.json')

wb = load_workbook(SOURCE, data_only=True, read_only=True)
ws = wb.worksheets[0]
rows = list(ws.values)
headers = list(rows[0])
valid = [dict(zip(headers, row)) for row in rows[1:] if row[0] and row[1] and row[2]]

old = json.loads(TARGET.read_text())
old_by_name = {a['name'].strip(): a for a in old}

def n(v):
    return None if v is None else float(v)

def i(v):
    return None if v is None else int(v)

def year_2027(r):
    return {
        'jointROM': {
            'hipTotalRomL': n(r['JR&F_L Hip total ROM']),
            'hipTotalRomR': n(r['JR&F_R Hip total ROM']),
            'forwardReachingTest': n(r['JR&F_Forward reaching test']),
            'hamstrings90_90L': n(r['JR&F_L Hamstrings 90-90']),
            'hamstrings90_90R': n(r['JR&F_R Hamstrings 90-90']),
            'hipExtensionL': n(r['JR&F_Hip Ext L(Degree)']),
            'hipExtensionR': n(r['JR&F_Hip Ext R(Degree)']),
            'hipAbductionL': n(r['JR&F_Hip Abd L(Degree)']),
            'hipAbductionR': n(r['JR&F_Hip Abd R(Degree)']),
            'kneeFlexionL': n(r['JR&F_Knee flex L(Degree)']),
            'kneeFlexionR': n(r['JR&F_Knee flex R(Degree)']),
        },
        'isometricStrength': {
            'lhFlexors': n(r['IST_L Hip flexors(Nm)']), 'rhFlexors': n(r['IST_R Hip flexors(Nm)']),
            'lhExtensors': n(r['IST_L Hip extensors(Nm)']), 'rhExtensors': n(r['IST_R Hip extensors(Nm)']),
            'lhAdductors': n(r['IST_L Hip adductors(Nm)']), 'rhAdductors': n(r['IST_R Hip adductors(Nm)']),
            'lhAbductors': n(r['IST_L Hip abductors(Nm)']), 'rhAbductors': n(r['IST_R Hip abductors(Nm)']),
            'lhAddAbdRatio': n(r['IST_L Hip add/abd ratio(Nm)']), 'rhAddAbdRatio': n(r['IST_R Hip add/abd ratio(Nm)']),
            'laPlantarflexors': n(r['IST_L ankle plantarflexors(Nm)']), 'raPlantarflexors': n(r['IST_R ankle plantarflexors(Nm)']),
        },
        'functionalMovement': {
            'deepSquat': i(r['FMS_Deep Squat']), 'singleLegSquat': i(r['FMS_Single leg squat']),
            'pelvicTilting': i(r['FMS_Pelvic tilting']), 'scapularControl': i(r['FMS_Scapular control']),
            'lumbopelvicControl': i(r['FMS_Lumbopelvic control']), 'trunkStability': i(r['FMS_Trunk stability']),
            'rotatoryStability': i(r['FMS_Rotatory stability']), 'totalScore': i(r['FMS_Total score']),
        },
        'trunkEndurance': {
            'flexors': n(r['TME_Flexors']), 'extensors': n(r['TME_Extensors']),
            'leftLateral': n(r['TME_Left Lateral']), 'rightLateral': n(r['TME_Right Lateral']),
        },
        'counterMovementJump': {
            'jumpHeight': n(r['CMJ_Jump Height (cm)']), 'reactiveStrengthIndex': n(r['CMJ_RSI (m/s)']),
        },
    }

def empty_year():
    return {
        'jointROM': {k: None for k in ['hipTotalRomL','hipTotalRomR','forwardReachingTest','hamstrings90_90L','hamstrings90_90R','hipExtensionL','hipExtensionR','hipAbductionL','hipAbductionR','kneeFlexionL','kneeFlexionR']},
        'isometricStrength': {k: None for k in ['lhFlexors','rhFlexors','lhExtensors','rhExtensors','lhAdductors','rhAdductors','lhAbductors','rhAbductors','laPlantarflexors','raPlantarflexors','lhAddAbdRatio','rhAddAbdRatio']},
        'functionalMovement': {k: None for k in ['deepSquat','singleLegSquat','pelvicTilting','scapularControl','lumbopelvicControl','trunkStability','rotatoryStability','totalScore']},
        'trunkEndurance': {k: None for k in ['flexors','extensors','leftLateral','rightLateral']},
    }

merged = []
for idx, r in enumerate(valid, start=1):
    name = str(r['Athlete Name']).strip()
    gender = 'Female' if str(r['Gender']).strip().upper().startswith('F') else 'Male'
    group = str(r['Group']).strip()
    existing = deepcopy(old_by_name.get(name))
    if existing is None:
        existing = {
            'id': 1000 + idx,
            'name': name,
            'gender': gender,
            'category': 'Sprint' if group == 'SD' else 'Endurance',
            'group': group,
            'data': {'2025': empty_year(), '2026': empty_year()},
            'yBalance': {},
        }
    existing['name'] = name
    existing['gender'] = gender
    existing['group'] = group
    existing['category'] = 'Sprint' if group == 'SD' else 'Endurance'
    existing['data']['2027'] = year_2027(r)
    merged.append(existing)

TARGET.write_text(json.dumps(merged, indent=2, ensure_ascii=False) + '\n')
print(f'Merged {len(merged)} valid 2027 athletes into {TARGET}')
print('Removed:', sorted(set(old_by_name) - {str(r['Athlete Name']).strip() for r in valid}))
print('Added:', sorted({str(r['Athlete Name']).strip() for r in valid} - set(old_by_name)))
