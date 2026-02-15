<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {

        User::firstOrCreate(
            ['email' => 'test@example.com'],
            [
                'name' => 'Test User',
                'password' => 'password',
                'email_verified_at' => now(),
                'role' => 'user',
                'first_name' => 'Test',
                'last_name' => 'User',
                'middle_name' => null,
                'suffix' => null,
                'voters' => 'yes',
                'birthdate' => '1990-01-01',
                'age' => 34,
                'gender' => 'female',
                'place_of_birth' => 'Cityville',
                'nationality' => 'Countryland',
                'civil_status' => 'single',
                'address' => '123 Main St, Cityville',
                'contact_number' => '123-456-7890',
            ]
        );
        User::firstOrCreate(
            ['email' => 'trannek@gmail.com'],
            [
                'name' => 'Admin User',
                'password' => 'password',
                'email_verified_at' => now(),
                'role' => 'admin',
                'first_name' => 'Admin',
                'last_name' => 'User',
                'middle_name' => null,
                'suffix' => null,
                'voters' => 'yes',
                'birthdate' => '1990-01-01',
                'age' => 34,
                'gender' => 'male',
                'place_of_birth' => 'Cityville',
                'nationality' => 'Countryland',
                'civil_status' => 'single',
                'address' => '123 Main St, Cityville',
                'contact_number' => '123-456-7890',
            ]
        );
        User::firstOrCreate(
            ['email' => 'superadmin@gmail.com'],
            [
                'name' => 'Super Admin',
                'password' => 'password',
                'email_verified_at' => now(),
                'role' => 'super_admin',
                'first_name' => 'Super',
                'last_name' => 'Admin',
                'middle_name' => null,
                'suffix' => null,
                'voters' => 'yes',
                'birthdate' => '1990-01-01',
                'age' => 34,
                'gender' => 'male',
                'place_of_birth' => 'Cityville',
                'nationality' => 'Countryland',
                'civil_status' => 'single',
                'address' => '123 Main St, Cityville',
                'contact_number' => '123-456-7890',
            ]
        );
        $this->call([
            BlotterSeeder::class,
            UserSeeder::class,
            CertificateSeeder::class,
        ]);
    }
}
