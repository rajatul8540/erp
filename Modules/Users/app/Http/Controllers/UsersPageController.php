<?php

namespace Modules\Users\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Contracts\View\View;

class UsersPageController extends Controller
{
    public function index(): View
    {
        return view('users::index');
    }
}
