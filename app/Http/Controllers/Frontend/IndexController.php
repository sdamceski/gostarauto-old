<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class IndexController extends Controller
{
    public function index()
    {
        return view('frontend.index');
    }

    public function inventories()
    {
        return view('frontend.inventories');
    }

    public function privacy()
    {
        return view('frontend.privacy');
    }

    public function contact()
    {
        return view('frontend.contact');
    }
}
