<?php

namespace App\Jobs\Crud;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use App\Models\CrudSetting;
use App\Jobs\Crud\SetOtionsJob;

class GetOtionsJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public $key;
    public $options;
    /**
     * Create a new job instance.
     */
    public function __construct($key,$options)
    {
        $this->key = $key;
        $this->options = $options;
    }


    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $c = CrudSetting::where('key',$this->key)->first();
        if(!$c)
        {
            $c = CrudSetting::create(['key' => $this->key]);
        }

        dispatch((new SetOtionsJob($c,$this->options))->delay(now()->addSeconds(5)));

    }
}
