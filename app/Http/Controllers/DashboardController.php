<?php

namespace App\Http\Controllers;

use App\Models\Blotter;
use App\Models\User;

class DashboardController extends Controller
{
    public function index()
    {
        //no of residence (count users has role of user)
        // no of male and female residence 
        // no of senior citizen (count users has role of user and age is greater than 60)
        // no of blotters (count blotters)
        // no of single and married residence (count users has role of user and marital status is single or married)

        $users = User::query()->where('role', 'user')
            ->select('id', 'gender', 'civil_status', 'birthdate')->get(); // only residents



        // calculate age from birthdate
        $calculateAge = function ($birthdate) {
            $birthDate = new \DateTime($birthdate);
            $today = new \DateTime('today');
            $age = $birthDate->diff($today)->y;
            return $age;
        };

        $users = $users->map(function ($user) use ($calculateAge) {
            $user->age = $calculateAge($user->birthdate);
            return $user;
        });

        $data = [
            'total_residents' => $users->count(),
            'total_male_residents' => $users->where('gender', 'male')->count(),
            'total_female_residents' => $users->where('gender', 'female')->count(),
            'total_senior_citizens' => $users->where('age', '>=', 60)->count(),
            'total_single_residents' => $users->where('civil_status', 'single')->count(),
            'total_married_residents' => $users->where('civil_status', 'married')->count(),
            'total_blotters' => Blotter::count(),
        ];
        return inertia('dashboard/index', compact('data'));
    }
}
