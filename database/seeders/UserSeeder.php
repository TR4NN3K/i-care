<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        set_time_limit(0);
        $total = 100;
        $users  = [];
        for ($i = 0; $i < $total; $i++) {
            $users[] = [
                'name' => fake()->name(),
                'email' => fake()->unique()->safeEmail(),
                'email_verified_at' => now(),
                'password' => 'password',
                'remember_token' => Str::random(10),
                'two_factor_secret' => Str::random(10),
                'two_factor_recovery_codes' => Str::random(10),
                'two_factor_confirmed_at' => now(),

                'role' => 'user',
                'first_name' => fake()->firstName(),
                'last_name' => fake()->lastName(),
                'middle_name' => null,
                'suffix' => null,
                'voters' => fake()->randomElement(['yes', 'no']),
                // 'age' will be calculated from birthdate add some random birthdate age between 50 and 100
                'birthdate' => fake()->dateTimeBetween('-80 years', '-18 years')->format('Y-m-d'),
                'age' => fake()->numberBetween(18, 80),
                'gender' => fake()->randomElement(['male', 'female']),
                'place_of_birth' => fake()->city(),
                'nationality' => fake()->country(),
                'civil_status' => fake()->randomElement(['single', 'married']),
                'address' => fake()->address(),
                'contact_number' => fake()->phoneNumber(),
            ];
        }
        \App\Models\User::insert($users);
    }
}
