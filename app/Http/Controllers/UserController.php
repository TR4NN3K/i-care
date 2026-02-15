<?php

namespace App\Http\Controllers;

use App\Http\Requests\User\StoreUserRequest;
use App\Http\Requests\User\UpdateUserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    public function index(Request $request): Response
    {
        $this->allowedOnlySuperAdminAndAdmin();
        $request->validate([
            'search' => 'nullable|string',
        ]);
        $users = User::query()
            ->select('id', 'name', 'email', 'role', 'created_at')
            ->when($request->search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->whereFullText(['name', 'email'], $search);
                });
            })
            ->latest()
            ->paginate(10);

        return inertia('user/index', [
            'users' => Inertia::scroll(UserResource::collection($users)),
            'filter' => [
                'search' => $request->search,
            ],
        ]);
    }


    public function store(StoreUserRequest $request): RedirectResponse
    {

        $this->allowedOnlySuperAdminAndAdmin();
        $name = $request->first_name . ' ' . $request->last_name;

        User::create(
            array_merge(
                $request->validated(),
                [
                    'name' => $name,
                    'password' => bcrypt('password'),
                ]
            )
        );

        return back()->with('success', 'User created.');
    }
    public function update(UpdateUserRequest $request, User $user): RedirectResponse
    {
        $this->allowedOnlySuperAdminAndAdmin();
        $name = $request->first_name . ' ' . $request->last_name;

        $user->update(
            array_merge(
                $request->validated(),
                [
                    'name' => $name,
                    'password' => bcrypt('password'),
                ]
            )
        );

        return back()->with('success', 'User updated.');
    }

    public function destroy(User $user): RedirectResponse
    {
        $this->allowedOnlySuperAdminAndAdmin();
        if ($user->role === 'admin' && auth()->user()->role !== 'super_admin') {
            abort(403, 'Cannot delete admin user.');
        }
        if ($user->role === 'admin' && auth()->user()->role === 'admin') {
            abort(403, 'Cannot delete admin user.');
        }
        if ($user->role === 'super_admin') {
            abort(403, 'Cannot delete super admin user.');
        }
        $user->delete();

        return back()->with('success', 'User deleted.');
    }
}
