<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BlotterSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $total = 10;
        $blotters = [];
        for ($i = 0; $i < $total; $i++) {
            $blotters[] = [
                'complainant_name' => fake()->name(),
                'respondent_name' => fake()->name(),
                'incident_description' => fake()->paragraph(),
                'date_reported' => fake()->date(),
                'status' => fake()->randomElement(['pending', 'settled']),
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }
        \App\Models\Blotter::insert($blotters);
    }
}
