<?php

namespace Database\Seeders;

use App\Models\Beneficiary;
use App\Models\District;
use App\Models\Institution;
use App\Models\Module;
use App\Models\Region;
use App\Models\User;
use App\Models\WelfareCase;
use App\Modules\DayCare\Models\DaycareAdmission;
use App\Modules\DayCare\Models\DaycareCenter;
use App\Modules\ECD\Models\EcdAttendance;
use App\Modules\ECD\Models\EcdCenter;
use App\Modules\ECD\Models\EcdChild;
use App\Modules\ECD\Models\EcdParent;
use App\Modules\ECD\Models\EcdStaff;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Spatie\Permission\Models\Role;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $roles = [
            'super_admin', 'regional_admin', 'district_officer',
            'social_welfare_officer', 'case_worker', 'reception_officer',
        ];

        foreach ($roles as $role) {
            Role::firstOrCreate(['name' => $role, 'guard_name' => 'web']);
        }

        User::where('email', 'admin@jamiicare.go.tz')->update([
            'email' => 'admin@ustawi.go.tz',
            'name' => 'System Administrator',
        ]);

        $admin = User::firstOrCreate(
            ['email' => 'admin@ustawi.go.tz'],
            [
                'name' => 'System Administrator',
                'password' => Hash::make('password'),
                'phone' => '+255700000001',
                'is_active' => true,
            ]
        );
        $admin->assignRole('super_admin');

        $region = Region::firstOrCreate(
            ['code' => 'DSM'],
            ['name' => 'Dar es Salaam', 'is_active' => true]
        );

        $district = District::firstOrCreate(
            ['region_id' => $region->id, 'code' => 'KIN'],
            ['name' => 'Kinondoni', 'is_active' => true]
        );

        $institution = Institution::firstOrCreate(
            ['name' => 'Kinondoni Social Welfare Office'],
            [
                'type' => 'office',
                'region_id' => $region->id,
                'district_id' => $district->id,
                'address' => 'Kinondoni, Dar es Salaam',
                'phone' => '+255222000000',
                'is_active' => true,
            ]
        );

        Module::firstOrCreate(['slug' => 'ecd'], [
            'name' => 'Early Childhood Development',
            'description' => 'ECD services module',
            'is_active' => true,
        ]);

        Module::firstOrCreate(['slug' => 'daycare'], [
            'name' => 'Day Care Management',
            'description' => 'Day care services module',
            'is_active' => true,
        ]);

        $ecdCenter = EcdCenter::firstOrCreate(
            ['name' => 'Mlimani ECD Center'],
            ['institution_id' => $institution->id, 'capacity' => 60, 'is_active' => true]
        );

        $daycareCenter = DaycareCenter::firstOrCreate(
            ['name' => 'Upendo Day Care'],
            ['institution_id' => $institution->id, 'capacity' => 40, 'is_active' => true]
        );

        $beneficiary = Beneficiary::firstOrCreate(
            ['beneficiary_id' => 'BEN-2026-00001'],
            [
                'full_name' => 'Amina Hassan',
                'date_of_birth' => '2022-03-15',
                'gender' => 'female',
                'region_id' => $region->id,
                'district_id' => $district->id,
                'phone' => '+255712345678',
            ]
        );

        WelfareCase::firstOrCreate(
            ['case_number' => 'CASE-2026-00001'],
            [
                'beneficiary_id' => $beneficiary->id,
                'module_slug' => 'ecd',
                'institution_id' => $institution->id,
                'status' => 'active',
                'priority' => 'medium',
                'opened_at' => now(),
                'summary' => 'ECD enrollment case',
            ]
        );

        $child = EcdChild::firstOrCreate(
            ['registration_number' => 'ECD-2026-DEMO01'],
            [
                'beneficiary_id' => $beneficiary->id,
                'ecd_center_id' => $ecdCenter->id,
                'full_name' => 'Amina Hassan',
                'date_of_birth' => '2022-03-15',
                'gender' => 'female',
                'admission_date' => '2025-01-10',
                'status' => 'active',
            ]
        );

        $parent = EcdParent::firstOrCreate(
            ['phone' => '+255787654321'],
            [
                'full_name' => 'Fatuma Hassan',
                'relationship' => 'mother',
                'nida_number' => '19900101-12345-00001-12',
            ]
        );

        if (! $child->parents()->where('ecd_parent_id', $parent->id)->exists()) {
            $child->parents()->attach($parent->id);
        }

        EcdAttendance::firstOrCreate(
            ['ecd_child_id' => $child->id, 'date' => now()->toDateString()],
            ['status' => 'present', 'recorded_by' => $admin->id]
        );

        EcdStaff::firstOrCreate(
            ['full_name' => 'Grace Mwangi', 'ecd_center_id' => $ecdCenter->id],
            ['role' => 'teacher', 'phone' => '+255755111222', 'is_active' => true]
        );

        DaycareAdmission::firstOrCreate(
            ['child_name' => 'Juma Saidi'],
            [
                'daycare_center_id' => $daycareCenter->id,
                'admission_date' => '2025-02-01',
                'status' => 'active',
            ]
        );
    }
}
