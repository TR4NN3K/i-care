<?php

namespace Database\Seeders;

use App\CertificateType;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CertificateSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = User::where('role', 'user')->get();
        $total = 100;
        $certifcates = [];

        for ($i = 0; $i < $total; $i++) {
            $randomUser = $users->random();
            $certifcate_types = fake()->randomElements(array_column(CertificateType::cases(), 'value'));
            $isBarangay_clearance = $certifcate_types === CertificateType::BARANGAY_CLEARANCE->value;
            $certifcates[] = [
                'user_id' => $randomUser->id,
                'registration_certificate_number' => $isBarangay_clearance ? fake()->regexify('[A-Z0-9]{10}') : null,
                'barangay_clearance_form_number' => $isBarangay_clearance ? fake()->regexify('[A-Z0-9]{10}') : null,
                'certificate_type' => $certifcate_types[array_rand($certifcate_types)],
                'status' => ['pending', 'approved', 'rejected'][array_rand(['pending', 'approved', 'rejected'])],
                'issued_on' => fake()->dateTimeBetween('-1 years', 'now')->format('Y-m-d'),
            ];
        }

        \App\Models\Certificate::insert($certifcates);
    }
}
