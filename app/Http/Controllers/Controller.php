<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Support\Facades\Auth;

abstract class Controller
{
    public function allowedOnlySuperAdminAndAdmin()
    {
        /**
         * @var User $user
         */
        $user = Auth::user();
        if ($user->role == "admin" || $user->role == "super_admin") {
            return true;
        }
        abort(403, 'Only allowed roles are admin and super admin.');
    }
    public function allowedOnlyUser()
    {
        /**
         * @var User $user
         */
        $user = Auth::user();
        if ($user->role == "user") {
            return true;
        }
        abort(403, 'Only allowed role is user.');
    }

    public function activeRoleIsUser(): string
    {
        /**
         * @var User $user
         */
        $user = Auth::user();
        return $user->role === 'user';
    }
}
