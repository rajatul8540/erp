<?php

namespace Modules\Common\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['captcha_token_hash', 'captcha_text_hash', 'attempts', 'expires_at'])]
class CaptchaDetail extends Model
{
    protected function casts(): array
    {
        return [
            'expires_at' => 'datetime',
            'attempts' => 'integer',
        ];
    }
}
