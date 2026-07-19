<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use App\Models\NewsletterSubscriber;

class DashboardController extends Controller
{
    public function index()
    {
        return view('admin.dashboard', [
            'contactsCount'   => Contact::count(),
            'unreadCount'     => Contact::unread()->count(),
            'newsletterCount' => NewsletterSubscriber::whereNull('unsubscribed_at')->count(),
            'latest'          => Contact::latest()->take(5)->get(),
        ]);
    }
}
