<template>
  <view class="page-wrap" :style="theme" v-if="loaded">
    <custom-navbar
      :transparent="istrans"
      title="Me"
      :titleBack="true"
      :isGoBack="false"
      isFixed
      :isLeft="false"
    >
      <template v-slot:leftTemp>
        <view @click="onClickLeft" class="nav-img">
          <image
            :src="
              istrans
                ? '../../../static/img/mine/mes.png'
                : '../../../static/img/mine/mes-trans.png'
            "
          ></image>
          <view class="mesCount" v-if="mesCount != 0">
            <view class="text fz12">{{ mesCount }}</view>
          </view>
        </view>
      </template>
      <template v-slot:rightTemp>
        <view @click="customerService" class="nav-img">
          <image
            :src="
              istrans
                ? '../../../static/img/mine/service.png'
                : '../../../static/img/mine/service-trans.png'
            "
          ></image></view
      ></template>
    </custom-navbar>
    <view class="top-bg">
      <view class="bg_wrap"></view>
      <view v-if="userInfo.loginName" class="personInfo">
        <view class="personInfo_top">
          <view class="personInfo_top_l">
            <view class="avatar_wrap">
              <!-- <image v-if="userInfo.avatar" :src="userInfo.avatar" class="avatar_img"></image> -->
              <image
                v-if="userInfo.avatar"
                src="../../../static/img/common/0.png"
                class="avatar_img"
              ></image>
              <view v-else class="avatar_img fz20">{{
                userInfo.loginName ? userInfo.loginName.charAt(0) : ""
              }}</view>
            </view>
            <view class="avatar_text_wrap">
              <view class="avatar_text_top fz14">{{ userInfo.loginName }}</view>
              <view class="avatar_text_bottom fz10"
                >Current Level
                <view class="avatar_text_bottom_tip">
                  <view class="fz10">VIP{{ userInfo.level }}</view>
                </view>
              </view>
            </view>
          </view>
          <view @click="onNavToBonus" class="personInfo_top_r">
            <view class="exchange_wrap">
              <image src="../../../static/img/mine/exchange.png"></image>
              <view class="exchange_wrap_text fz10">Exchange Bouns</view>
            </view>
          </view>
        </view>
      </view>
      <view v-if="!userInfo.loginName" class="btn-group">
        <view class="login-btn fz12" @click="handleGoLogin()">Login</view>
        <view class="register-btn fz12" @click="handleGoRegister()"
          >Sign up</view
        >
      </view>
      <view v-if="!userInfo.loginName" class="login-tips fz12"
        >Hi, please login/register first</view
      >
      <view class="handler_wrap">
        <view class="personInfo_bottom">
          <view
            v-if="coinList.length != 0"
            class="personInfo_bottom-wrap"
            @click="handleOnOpenCoins"
          >
            <image class="coin_logo" :src="coinList[0].icon"></image>
            <view class="personInfo_bottom_text_wrap">
              <view class="personInfo_bottom_text_wrap_top fz12">{{
                coinList[0].amount
              }}</view>
              <view class="personInfo_bottom_text_wrap_bottom">
                <swiper
                  :interval="3000"
                  :disable-touch="true"
                  :autoplay="true"
                  circular
                  :vertical="true"
                >
                  <swiper-item class="swiper-item">
                    <image
                      class="swiper-icon"
                      src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAUKADAAQAAAABAAAAUAAAAAAx4ExPAAAmWUlEQVR4AcWca5BlV3Xf17n3dt9+92hmxIyeSAKBhDEv4wTbOIlShvDy26LycIokH6BSwc6HhCSVSmLZVcH5YgtTDgEqsp0i9gcgcWFs4qSMTUwsgrHKUQFCQkKPkTTSjKZnpmd6+nnvPfn91jn7zu2eGXkkS7Cl3fu19tpr//faaz/OvlPFd9DVdVQRt3ci1npxMvrRvaEby4eG93z8sxtvfN89O/XR987FzKmp6M32YjQ/iuUTZ6rqU8PvoMgXNE0Hvr2uAe1npmN1fi6WnzkQJ9cOxkL/2hjG98So9/roxv7oVKMYVRvR6R6P4ejJ6FUPxLBei7q+MroVQE/fHzu9P4+Ze49GvII+XD2sqjtG396eNK296ADW9e3dWJ1ais7o1ujN/UAMB6+PTtwIQNdHXc1Gt+7GTkxFVVUxqntRdSoArKLX6USvG9BG1PjhaBsQ12O6O4guZaNqM0bDb1Hvf1L6JzGaPhH1YDP6/Ser6s6Npnsv/t8XFcB65e1LMbzipuhXPxC93tsjqtcBwv4YxTSAdBOYESIoBaqZ6TFipfOtiJ0eYEJTgWhNXpf4NHl9QB7VG9S9D019NAbVOTI+H1PLv1dVv7hSuLxYYSvdC8e+rn+mH2vHb45B563Ri7cyNW+JunN1jDpTMaAdgXKy7W15b5q5nK6CPoknCKpSZhGAdimbxlcOQbUV/an1GI0ej2F1V/R7nybv9IullRNSNfI+37/1I/9gJg5svRFt+Luoyt9iGt6UmrIFWgP6JQ4Cwezc5SbTe4py/mZeKZgIBU7HjE++DoxZ8tNPgfz8dB2D4deGg86HujPDu+PY2hPV4U+goS+cKxI9b465KKz9+JWx2f8JhH4v0r8iNkdzTNU9vNtkBq0G2Wp2mLAAnHn+MUPiFqis1/KwWKcmTubnYBT1pkDtnZ8KzAeR+vNo6x8D+P+KL9x7T3XbF5wPf2m3R6Lnxq+u/0YvTu+/JjpT72HK/qN6a/TSnHHPysYmASU7K6EdNbSP7FBqAEjMtHlExDGdZUQ6fegpk86MoonySJ5GSqVk3EzxhWlNx2mWq0diOz4R/fX/XFW/dhbiv5RrW3h+POrVv/1Opsi/Zar+VVZSpmrLZ9yZi/DNFgEgQQSE0SZ+i7rMrMEz+JNNnuVOz84sACwBDppUbzeNdJeZoofw+0jDK7U4UW8aTCAFUV+6SDiVPOuY6bIl6n426q1/H9Mf+wbkBfGm/nP4W7g/hyqItfZ3DsXG4Ofo43uYqnOxSfvj0ZdVyzbt00S6BuERO4zhKkCdakOAGwLMDiOwg5ZtA2r2u+2Ts1124sOOJxM9Mlw0egsRM9dGzOI783i0TMBL++PpkAzJ11kP35/aZhX/agy2PxTTa79dVc/PNsLpubn65O1vZqr9ItPo+2J9p8uiAQN7Jyt8cmzjshZEp1uNpm0fj9g8SgiAWwApYAPKCHJlLqH1WvyMJs+iYAUL0+DF+YWQSH8/IZo6JajXEz9AgYDDf8wshSNN6IBPU7DQP4kc/5Wp/R8iPnLsuWpj4QjTZ3cuFsMTP/EORPp3dPoNTNfeWK6smipCjDC1sdWW0ToAnQawYxHrJyLOYnY20bYhSNi3IgHJxMZ0Acu4mdLpzC955ut1zO4EU82aYkrPzrB4oJULr0bbnOaF2MrFmUfaOsuz67Ez+AzbrV+I6V994LmAOMmxcL4grOs7OvHEV18dM/XPx3D4ttiuZnI/l0DtJZcl3gXBaboDcFuE55iq62qhatY6+wCWqaCYQc4Z0IAXJLKuASbXDDXN8cACJGZzJJ2pAlrAtaAdM81iLMBgDlu5DIizL4MWUMfEpVI7UtZbnt2m+HcG23Hn1NyH7ybnspy9fVaX25Snbr8uuoN/A2i3Y6P25bR1C6HQRVvkIjfzhkzPgdOVRWHtDJ709g4nLYqJ1mDpjA5As08CaNU0mbDVdEnr1M6FmajgdPAjaPUMYVTM0u4iodNYBqV96Y1jFmMBARdvjFh6Y0s8iXpLqMw96ZjTo/iDqhr+XDX1kcsC0Wae1dX1D8/F8d5PAd6/YsW9laMS9LaIK1sIpU1O5O8A2PZTaByr6UltnarF/wBWk6yZwRXgZFX7AigOgmnXiDxkmG8TAJV1WzAzTwWWH+uOCzin5+D6IXovIURjXazHmikPwcU0xvzBiH3fw1Q/RJug78Y7GRYISHdpeG5qxMnmi7HefV8s/so3/6LpXGrD7EJHG504efstMdi6i+nzpmb62VsbtyrewD2zecO1iI0nI1YAUFuHnRO4kcChdR5lXSjTZgmcvmUzDgUveRLajCCCSj07H/Xy/qhZMKqTK1Edw57uQIBGDzWz1Oti7iqmdwVgLspZXx45pQkXFtCymwlfCbEECtCOErFEforG51ih6+6nY2rqn1bVL9HQpZ2iXtLVz/zIIivUJ2joR2Or2C6rOIcme0rc7cn6ExHPHGHKrsfwLODZNAA6Nbl3SZ8aUaoaFlfidljfNjNauiLi0HVoz6GopufBEjQwVKNnjkZ1/9eiWqMB7SjNK0LR6JpqvcOkBU+M5C9m82jf4tWA+Bq0EdXNAoIxEkTcL850NznBfDA62x+rqo9ijy7uZH9pt13/8+j0fpQ9X0OTjbS9yylghh4V2ELrTh6N0Qrn+OMs2XTGGVFhx0P77WA7vQztjNVSOzpoFej2+wCE+nD6qDfQXrc4B66NzsEb6CiaYyVXFk8n/Zno3HRFjOZg/PV7o0LbtYMdqnPKSD96hgDN711PvtUFETFjCODDI6RpfB5tnIVAWfxjn4zbtlL3R+9nVd+qH/x7H61u/k1s04Uuq16YDa/H3vlDMPtvGPKl7OheonGjILXNNmXlSIye4EoO8BIfQaNTub0ww6HSC6B1vUGZRwP2XUMnnHOiq4PIcufklEttNkRA2istnUc5tYTNdP30IxH3CyL9EyQ9410Wq6H2FvvYxad9tL5Nubi4Sh94A1Dd1IJHW+PNNzRdhN03/Sg7jw/C4K7qIpe2rURyPe/qr9/OrfC5D2Db5nJU1JS9WxbzlFQDtHos6qfYqpyoo6twasIkeMiagLnn6kGgYHPMsUWmZg+QuBrMFUS6op4CnPsZMou5SA2RCJScFHUnqsPczcKz/upXuLMdNWPNwlVx7+pK3cH2DtHGAUrduYqmWbVz434WHjUD3/0zQERFPRq65Dtg/J9uSPrs9vWxMPVPYuv4H5H3UFsyDi4KYEyv/jjz75WxxVDvulRJJNvKCMAlcayvonWnsUmDnF2hgCqOnAVT79IqsrmpI+yD8OKVlIGyC0GFoBpKL1eFwMEy6qqTTRrSXhnEYj6chltcYL/kxqjfxO7qzCmqwavivvb4Y9F5hAvrLosqslSuaUfgiSZ2aDpXe+x0dNDc6T+PuOI2CpEtB8nGW7czYJS6r4yp+j3s4u7Y+03mAgDroz98MDbWX8Ue7XBOB0Y5Bbcj6YgkfwFk+p4+jfatJQYVSpUA5kpLPUHrknDupCfPAXG/0iNfLUoHz1zJS7qENqq3QTVGWdqyMYik19E2jnLVIZDpKFc3ulcD6sFDUd9zNwo8avaYzvJjAEm7vWupp8IJYv8IID7ItL6lkcM2x4pDg2tbM6zMPw3KH6HGU/ixQ6I9buXcMsv3zWhgP2VPFBGqSTTE9sld8Cba99Cx4OtEdDwxqX3zgDODCvZBc+YAg4qd6TJF1D4FzvMvEYFNPuTpCjAJVJO1+68E+ASuLbG+mikjTzjbILNF3AvcAZ9XXv6GqG95XcObFdgFzc14DYgDfNpjFx2AjbWvUx8zZPtqdrZDqNsSpu4NwP5uTmWqx9jtAjA/AM3HNQjwg3nIL2QyK4LaQAdhuT0Z3X+UDfMwKvaogXCxgEJPg2KfjGky8riAxHbcs+/OgI30GicJ0nkJAS8+wCUAOVBEBaMY8pQ//1iwx03kj7WlkFA2QMYNdgMvf03U+xhApzGWo0I8T3V862PKQ++4MJFUhlh/mEz2ROkK/zbcZHCG8VPs067Ko21LtQvAuO++Ljb8LaycGJSWYhzAKO2QYY3NW4HX6VzhEjw1r4903oh0XUFkLVAECsXejQ9JlM1EtQC4aoz8lE+fgBJmj8xo3bisEJrflheyDP0jGsWRts2ZhRjtZ0A9qgkik8MJ4Vo2fAJacMmZsUa4cYQ0/SoXu3luJN9wUw0fvh5FuC3iKB1t3C4AT5za14fgx3ZpX6HMEKEAr6bj9eNPRUebB14xB5s+kR583Y50aUxXBNlBAM7CTtvq4NWYQ3qRU6TVziR2bmXEivS05VGysnBM0NCMy+Bfyos2uuDQRkXnq3nk6oOezSGei1xHUd0SskLnIHsuP8OqfA5bOEAbc+W3vw4y3hk0rDkO1e+OQR+70LhdAB48sP3dbDGubc67hWRPSI367Ar6xZBp92bJSK1jWHOjJUEBg05436eES/sjDl6LjUTyFK7lO8ZEVcCVdAmtW+KGRWsvIKYwtZjQwRFIPVO5WliMuk9c6wWO6VtNDMzecAVSZ+469c5glrYeJ0O5deTpVQYvewfD7+XPO+v6kw5HzjPDdOjVW2h0OgUR8Uu51WcQivJZhHLadjEuWufSU22c1VV9BVliMVkEwLzBmeC7S8iW1jYlsfO5rSGuncxqJSSRdrJNp7ZBL9iZT3lquDzImuEI2CMyCaBx1zYBRQu95MipvIFabgFiXhelIBS0zuV7c4h5G/xgxB/SqQkA67vRpW71XTHcYVdKY7pcjZpowYZyZKSRWWg8lwqcsufeTe2T3j+MmDavj6Tu99LJ184Z5B8i5sHAtO3JK2mMW6aTVmfY5qWWlTxpW5oxX9JmpWzOEuQQNKewniw3+5UgQjM6QVqroZZ5snLnrUt+tik//GDEO53Oy1Hj6y2WTeP6S9fwkYXXAkPYy6mtZKeM6gRp5A4fEhXOc6kSFnvR9B4a6qTNYMTUQo9d5pVyYmNMisbI29VdsuKMZ5o/4/wShz4z2zA7WujN00GrbMuHmQGcNDhD5wmpTGPFJ+5mQYuUlxFO5R2WZReT8blTfoKAtz+dODiMwU1kTABYsbMdrF+VDSpsWQDsoMIlANawRVqWZweA1JL0pM1Ue63rNsKVdoOVMKc3+Tp5W1cvbWZbz7SZxbX0JZkEJpKwDdu0WeNy47qWl3LMsupf91oGkoXOWaM9LFpoiCaKpfeVuSoLohqYhtECGnATL1XKyMIUw1fU9dv75kb9Z7Db2VgGiFvHx6kssBMIUIRL9GnR28xs0SKZS4xQnh09v26zpG1zRj6DEKcJOU61iEk4ZjdOpPbIBLqMNyVjwuSff9oC6dpohgV4E8qra2U3WAeRA9dxjLsJsABzmukjcHpnklObRWXkrG2rxQAtzD2h/EpjRFUocOBwg0pfN5MAwmg6Oltv5vSx7zxtW0nNc2qNtcwWsYFNTeItkto7NWqAVvqJchOa0/gzALgD4E6b88x3RXcn7IFuQuhMAtIY6AJYEu7+o4aUqqktpB14bduhVwIUe68ec9aLU7vS+jymI3auHXxszGuvvPKGJtulfmlf8zQYMCKbhxoYTgJhr/qx7GVpPMUygVeA1G0a1e6xkDSuJZaxJGqgm9ctgNtQC8nfIO8o9sTRLoa+rX0+gO/YtTwzPRm3Ad1e2jZfUge72NREcYJ2i4H1XnHxMLJwrptGoDKVHVySuZifkw/13LcOylGFPPuYnriDMaxfGsPurQ2Ai3ETOa/jeYa18RMNk0pZFDDtG+WCmCRmIlgSAJRfgtTAIeAZFlZPsE9YY354GrBejiThpJOVLttpE5N5FmTasPVNRlupVDY5SWs+zjzlWTgAeADYY+vl87iyMmsHjQPgyP3gQHUUzUks5AsTFIW/hwfbWzeLmLPwrayU6K0E+Iu5yfzx5af0Akcjhmqg6p37wIn3EtogLlv5toI8Lf9xM0aop0glL9tScPNKpkIRzzT5Y/o2T7K2StKpToVecp2XDHkKotvuXaf00Dk71EDsoKLU3tBM8ie1y1HMlm+2MzWd+w/beTV7G85oMBZhK1/KCZY2JO2LRNB6L5jTnKRA2hPv8hxRZ7vszmKU17GHzZA1QCpndtJQR4YAZX6T08hjkYDIyLClI5bOOsm3rZg82rjkugSU+tvsV7TXKoFXar6CbadwbmmoVnmj42G5fC/NQWvY5F+7yOans7U67NT3esXIijLgA2E+9LHHNu7U1LeCEGumMBJNU0UB7I8IVa7KcFW7nN5+DEGo3F+p1wkixE5hhW8qWnlXtOkkPGxyotlG60pGCeFTosmnJLJ35xmUzjsAfq9eebxpNIFFSLdlyJjeQYBNVvHWPFWy5Vv4QNIOcn9nNFzpgNFhOrvO4b2Xj35Sh+UuN31x5LlFUcNmBRB9T96ALIB6LxEEyStgQQTjvJ1Ooag/X+qQ38rVKJSgUp55/pkAJ08jhZiwRLMipJnRZmag7G12IRakHTZ5j/0fbByH30QLugQPIQXQapClSwXQKGIr9wIngYqCjR/VwxN8AsvvWHM5+m4ehxpOCFzR7JecsxOZoBx18lWU935mpdCttnobrBD5OQ6w/K7hTDBvBoGcFmkishKZEy5tqWl7Ap8ieJK2A5nxybolblji8igOXra38jW+3n024vhRChTGfHnivQBx1rRNZHdnmdr5HVY6+jbJWrnSHAzXR6c2TnVQuC20kPtvCjimxQAbkTWcCuYhgD47JCfiMvA1lI5kY//UQpnj880yYX5Jp9xqs/xJoYlPOsvGzsSujHHJOJLFhY7wAvK2THmV4+hXIh74k+ZDv7dGrdknAkuBQ/3ywzVJ8SKoParmczlpdHtApFo93D7RW+yP+GDCdegorhoDse06rkZZWRAFTx23FnmWacdm2YgrYGkjpz7aqRb6gt7QUSWag5bj4SpsBcV8Nre3nMrjdqiXxf6ZaL8MsNl623bDv8HFgKaHi9WY9tBbXGEIoaAmPWUoaDUHgL5eynYKvSDSJ52Ad+JMZ7RxUAAPYgN400yBy/yWAGr1C0e5UFgEVGiNsc/GZg6ST1qSLAegXFQKvfl48T9LZzziOYPSZaWSIDR9Phinm9yJZNuJQtxWK2QJqnmCssOqv0l/vCHX5OSnuMkKyC6dNqbVkco31R5L8mOYGEzSE9fUMCOrqjO9s3Z6TRvImwm+CiiXtO7AXepFO6ccjWSBaT1E7ucMZ69rGociXTJnKjsAetuTr8Kdo85T7AV9jereq4xPU7P9qwCt80baNkpWMjJhXpufdnPPYKUZaeUc0s48G+c+i4Enj7TlpQF4JC3pIotycnNUL7A/zBXYvk8665CuEGBnc2d47Og3OigML3ZYSChLLfQ77Rpqn1sYe6+zlgR68rSJO4ysT2v98pZ7NItbJu4Lc0QIigyyepwj3ZEnOCMT+s6CXyHENNJrxK3qHzvVRpNfNk2e2baTJqDIZeZEvK2axALOKltr47zGEiT9eEGUJ+DLOAenYVUv8GxkH9rqO5HsD/mTzrxZPhTsrH71c790/EQP7dii/hn4LieAynOOM+ACWjgDo2RiLxReCQ0hGgBAh5uNpZsbjfQRpWQNEkYy6gzJWY5C+pE7nj7JSwZWezVihs452vswBz7v8F4pr81glO3aXnFt3PwEsc2fJFG+BJky4xu84trQ3GjYlFsV02njkSXbcjY5YwhAuLrmIN/luXAotNJo84pzEKZGVb16/Hff/SkfoAzicdpyfU8m2f9NGj39DO24spZGi6Rt6GLi6x1fyu+7hUZa42ax7ZURJ8xtjDJbpt9A4LMMwAmAfPR4xL3fjPgWvku+zz8u0Cp6Z0XrJnPBMIps6U1bCJ35Or/xHn8Ingrg9BVEC9Q6nTyxyz5BVgOdNAe40dsveCiGLgeRMIFu03PwWTt5rHt67UuSOIUfZCPzhImxBsrbL1SrTLUikOWFofHsEK1qL32PvHgDWRBb1zrF54iRZGuVT3gtt68JBmFJCObKscZelhEft1eYCVhbZ4MB3ka+aQDxWtNxtkzz4pX8k/eyIDpLrEOBADvoyZPQn1ZoRvInFmSzT62uph89t2fwy2mtsK0TRHcdbsfOHf9CHOwwlZo18QSdfirJpC8d9E5vFe1Yxsb5AKj0eNwpa8DQuz6vwPd/NwNKh9YZeZ0d0jP4yRM7LguvzT0FEk0587gpyAp8hImwjAb4qsHvsPK3vZyyhuQJ0BpAP/1QYzpmkU0ZF+i4K+cGoJxGH84C4vJVtGGHqCefBMWWVTcE8egKlmpodfX1fJ6FT26grWPbeIVPO0R0FsE3nhmOtlb/tPPEo9ZkU7HBf/04kVMOzIp5yLTPc/mEGfthngbXKhMuO4dAG4C2CM3+NwDm3ciHcLZdwDPEOTM88clKmdzx+EBK0+fHnVin8MgRfv6L0D59c/+pmPZZrdRWrTGoTz8M7Rkqke8Anlmln99qBoyspJ/Hpubi1IKXjcE3QUS+nL6kHeUrrsUevwT6RXjK1AZ12TABPLzFnkWY1TMnOutrW/G/ZQCA1TtYRD7Hsy2m9hg8S6wrQCefZqG4Eub2sjCWoHWZxZ8N6Oavxo68OuLUN0nTwXIjo0zyd4AAM7+ZKzt5auCogEg8fPHAE5BYYopeoTaKLIQOpjPiFPnr7QA5CMqkDKnFhLopNNGV1w7la3UzASE1TyHg5ebaZ3UL9G0e7x3h2A7IUK+DztH28t6FcvWJb8Tp4yerOxKt7BYE8TB6eBbaxcy2w/BOt8UIrzzJR/Hrm8wyQIaTbocBWadz8zc2qJz+RnNwLycS+pKt2Q+9ANoXvLPGB5G52Aj0aTRqDdt6DMBcVOSRt91NvcTEumTnt3yBV15B9BZlmgzjApZnWRtUAIBTm7Rn3llqKpw5ecSTCfnitrdvytCnYPX0CIWy9E/x6RSXjge/rU1/KyEP7sjTF2an6YgjuoSa57HOSpNOQtw2C4Gte1vjtXnvPkzAU2QhvB0UtOLtT3aylZdtZV4Az5FGgZrLWUKBaumyY/Q/NdgmlV5+Tibjfuj3HOveMrVN4GCQv7GjgjNKeqep76P33US4r2lQfmWGGbcx/k9a3lXXCFet3L/F956Hqr8ej0ihawDcH0+zDn+JCtfRwGI2ogzFe/ZdPQEzMhYOkk81hdHZyNiR57WRG+keAF75Rjr1KGbgARRgvaGyT1aVt84O4Xw5lXadMdAeOk6pXfKXvm0u21NZrJ8dJHRw/O2cwOU5HE2zQn67oYFSN/moodjH5Rtb8BoIqAAdtLu2bfBkYx1zvLF58CvMqFVea8bnkrb9k7Wr2zgF/3p8hkLegsX3ZoN2VCGLoOtMKb8T6BYB0d7ZYBHOfDsksPzTBfldZEjjCzchwGFAvLdZANRGQZNWV+obkueDHzUxV2ebExyayqEWJAHSWb/IZtyfBHsf6WbdtNpkO5IXr41YvAqZXgo9oyRYlo2FsCI8coUjOsdILfFQ47EvR3UGMzaMVazAH1ujuPPwd+PLaP3vwotXiYgtL4UXSEPTrngnYaRwS4do1x6kBIS6lLyJCq5a597L496hv4YZwC6uHYEP+ZMXC4WF1ZEop6hcnMp6pTQsU6w0UwCkaDzYyiM/vQDq8002g770UgaDqZvEEFimk1/pRx6bKPNOcImpe/z+qE480rS/AT59Pzudd+cBnImVnZPxP3jG8l74X5PMi/2BX+OIuBqeOtr0culqhECKcukgXQojNQnTTqNz7Nt8/rbv1SwyAO+258zj2F5WXMvLlCwDZnXjSle8ab1OvrpxW8QFU1fKBMLPmNrjeWaAG+SyIuf+riHf/ZfKDtIUKj8PgOtP84Oe++kjirOJ7nXjd+KxVKlxtTGA1bv5nvax+DqL1R8h2E/nomVpmcqlioIKor9GMr5wLTRlKEnbgezYZO/I3GKv4tf+WbYMi6x+GnE/f557vNn4ukLanqzkIe/UOkKBk13xlu91mQeBJw83/nMM1Nw1xAFRl793gCjBkxha+enG/GjczfgSBpnf2cTTDzBTMF0NDl9GxEfACTTPuzGAZlXv44XcnfFb2Jx3UWnfeAW0U3o7UhpTc04xnZ0eM1dRXgoKTStdEVJpvco6h/b6TbaH2rkYHXgtBv1W8hmQM0cAGoHHm1nox/MZvqXTWS7CeDfY2jI/6nrnN4Xvs7ImcOTndxyF11mnCIS8KbL127gvyfYxU3qYnVOPooEnoaHuDuo0iAeo7o51l9sFYJZMxxch/j1AvB3t460gucUO2mBp39C92cpjnEAAc5Zp4i//Ljk9knsjtJ8N8jaHDmXnWWyWb2hWRkc8H3vTWD4VhvcOeXqnktPQfc4MGuw+zptjByJ/QIhQ7vOcPg6w5mU84kbbtIuE8ieAgkfCXz3t46jUYyYIntsvL1N0XU5q2/EA2xdGf7eTzQWu/lC8BQA/DOKvIOzgm+lkWAbRuBpp2nDpIHbjGoShQ2OUieouaIUM81yxU5tIGM+fRVDfaWTvBMODc/7GpM3LCwEAEkinZaJgfcHRWSZ/BbuUs5wy21Zzl9DaZdrdQcFWHsRGH2cQmcJrbslQ4Tq+ghL9ZPXmCwG8UANtcyfuBphfYxr/LPLwgzXyiiZabi36V2TP8OwJ6tHoArYn/zEIOu7iIjDS6hQ63URegkimZYIzUgPtmBnQGQhGgtLGM41AgmZ9ifKs3I5oXppa18oXc23ZLKaEX4DGNNp69mH2ukcYFDRQc+T7HjV4yO50O34lbtv9+5DCVWgucNUHWKqn4r9Q8S4KT+YUVpsdcGeIMuuUjzbGzmm2+ii24xFoGcUO2xXv45KQoNQbV9gbkQCGaZOIF/BzWpJvWpC1pamJEwzTBpNO8Bo2F7YnPV67vYCtW0bzRsh58usAyOx0kOSjeVEDdcP4FLuEz1Bi5QvcpYZI6opJfA0PWn+WS40PpBY6i9Q+7H964+Kjd/D1ctQ7DX3a62rrTYe/3598d32xlscaUwoNYS6gmeWfUkZ0r8ti/qihXhSUPmc+eT6uFLh5Tkn5WxfAW9fWsTvwB0B+x/FFlufwzbR/96F/746/GffB4rkBqGwp9l188tyMj/Pjz3egHFVuLTRz2kC9ICprAZHoGFS1lVfDMcNU2X+4WR2HpB1piXYZefNwu0DMnrf5liVBiTT5F/srgPr8HsIgzvHrhNlFnprw4ysfD6w9zWDyGxcfA2pHvf3xYtV7TRcxfu9M4Wn6/a/jQNzFy/F2NbmwMbt/SYe8df045+SluAPhXwNgnpUZJbygGQqcHTN0jLKThDrLXan9/e+TeEd/H0CWLYYPv62TDxbbAU6bmC1TYB4+bZ4NJjGhcVxpq62aed4B6v2XO1xZZzhNMA8rf7qwwq8LOC3kCu1e1Pra0bS9gMk/UZhTt8PtwwY7EU4ezwbepAjZ9qX+0Kcq7ox38U/s/BbHyYXUQqez3r44pdVGBdKbZ8iAJuCCqxN8jf0cm1ufmbmFWQTUGfZtU3TWH+SUaV5sp+DkW0MibpOsb1teR/m+z2kpbf5bgxQYF0BHbwuwzjFNtxi83JLAw8HwY5mzQuDUOv8hoNwqMYW3mRabcQ/+F2Dy+94TEF7S2c3LdsMPx/v59bf/YtEBpm41Bo4+ZKcKiAKY03eCtX0qTiATZP44ZQXBq3l/3u+DcC8qnFqC4Q8XBdeX/p540tBTvywssEgFVHO1Mfk++xw3WPyC1G8igpQvKOBpb/UzDJraL6g7gsv2JS9A4LERR7gZvZPwP3nZDPWzuucEoOOHNfwXaN57AfA6gJxK4NREwdMLpmAxmDl29quAd7HW9uapSXkhCqMECQaeELhlrsmvLOORUu20WOdcv4nRd8UsF6fyc3BSU6H1l4WuuvlVjlDtdBFRE10w9F5ueGLZ4GL5TPxyHIuPerSFy1/o7O5lO2Sr632MzhmONJ34SfxfoZnme7JcChh2wOb1gqfGlbISkpVuEmAzsiN0SCetftN0hV2XGAfP8VqTYJEnnW2ZtlelrlqcxAgjyO4OcpuEvfNfVPKZSpdGN7gHWIt/xmnjD6h92c5mnrPj0sHzyWuYwm/DLL2HGXdzMlED1UY74LolcHbKVuzYZGulg2JS4kR30UymS91CW4AvoJlv3LYN1UBfePqaVsB07vEW0L4phPHTpxeP23yaW49P43+++v4Lf9LfVLz03yLWpSkuUVLfgZjXxfxgKl7Lm8p/CZjvSpCKRjiFC3i2UvKNl1YnwxK3vYvFS56hXkwKzwSMtOE4j4jbGIFM/FpbuASAnjb8bDsaPoaZ+WXKfzNuiZMoaos0fC7TFbEuk/xCsgTymriSfeI/5jXq++nAMmL00vzambFGEC+dk01peRJk83WlrMQn0+ZZRzcJ3CR4TlnbcvFITMDF2TBHJv8wERrpm8iH0LoPk/tptios18/P7RXt+XGhFkD2uHp4E38/iMw3s4j4dLhxBUhbs6Ml33TxBRRrmKcumGdYaAyLmwTMuGVlgErc0PqC51aLBR7Tcgbg/pDYf4xH44uXs9JCe0k3KdIliZ5LQf3f2eKc4B9mnInXIvz3Eb6M+r5D3N1BOz3Z8SKJYYkTzXgBs6QLTeEhcOYZlnihMW19r6Sm4gvEfwPaL1Y3A+QL4CZFfQHYnWfBQvOyQT8OY4Z+iJ3DP2RxuQ7hzwNZOlhCOyogxZX8ooGTZRcDqdQvobCNWFe78TV2A58n9fs8Jb2nupEt8gvoXjQAldHV+tx0HJivcuP9NrL+PkDeAFB9OjdN5xpYlKJoU5FoMixxaYwXb1pzIGiGTdz1fw3QjuA/R/y3aemheF2cxTRe1t6OOpftimiXXeH5EOZR8ON07wqAG7B3rONHSN0CELbP4ThuYnotJIj8K/qkz2uq4KiF5zXRmBTS8a/9sFx12MVNhf8OwdPk3QftVwH1/wHXg/Hm4B/hztrWesHdtwXAvVLnyv0qvrls5GWtR8I54Pgu6L4fEF6F55+eApgeZ4IRy9EQ2ir/hYZF8of4NfwxQPu/pL7EZcfDUB2L22KFDjUA7230RUp/RwDc25f6k+jLKXZs7+MfgvokE26ad9vbgOsUH2L8+5x8ngEi/slbSqb4vD0FaBqBDeptoHOD6g7S3wH3/wGM2w1OyOG4QQAAAABJRU5ErkJggg=="
                    />
                    <view class="text fz12">1999999999990</view>
                  </swiper-item>
                  <swiper-item class="swiper-item">
                    <image
                      class="swiper-icon"
                      src="data:image/png;base64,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"
                    />
                    <view class="text fz12">19990张</view>
                  </swiper-item></swiper
                >
              </view>
            </view>
            <view
              class="personInfo_bottom_btn"
              :class="coinsShow ? 'active' : ''"
            >
              <image
                src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAxOCAxOCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNOSAuOWE4LjEgOC4xIDAgMSAxIDAgMTYuMkE4LjEgOC4xIDAgMCAxIDkgLjl6bTAgMy4yOTNhLjY4Ny42ODcgMCAwIDAtLjY4Ny42ODd2My40MzNINC44OGwtLjA4Ni4wMDZhLjY4Ny42ODcgMCAwIDAgLjA4NiAxLjM2OGgzLjQzM3YzLjQzM2wuMDA2LjA4NmEuNjg3LjY4NyAwIDAgMCAxLjM2OC0uMDg2VjkuNjg3aDMuNDMzbC4wODYtLjAwNmEuNjg3LjY4NyAwIDAgMC0uMDg2LTEuMzY4SDkuNjg3VjQuODhsLS4wMDYtLjA4NmEuNjg3LjY4NyAwIDAgMC0uNjgxLS42eiIgZmlsbD0iIzRDOUVFQSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+"
              ></image>
            </view>
          </view>
          <view class="coins-wrap" :class="coinsShow ? 'active' : ''">
            <transition-group v-if="coinList.length != 0">
              <view
                @click="handleSetCoin(child, i)"
                class="coins-item"
                v-for="(child, i) in filterList"
                :key="child.currencyCode"
                :class="child.active ? 'active' : ''"
              >
                <view class="coins-item-content">
                  <view class="coins-item-content-l">
                    <image :src="child.icon"></image>
                    <view class="coins-item-content-l-tip">
                      <view class="tip-top fz14">
                        {{ child.currencyName }}
                        <view
                          v-if="child.currencyCode"
                          class="tip-top-tips fz12"
                          >({{ child.currencyCode }})
                        </view>
                      </view>
                      <view class="tip-bottom fz14">{{ child.amount }}</view>
                    </view>
                  </view>
                </view>
              </view>
            </transition-group>
          </view> </view
        ><view class="queit-entry" @click="handleLoginCheck()">
          <view @click="onNavToPocket" class="item">
            <image src="../../../static/img/mine/wallet.png"></image>
            <view class="text fz10">Wallet</view>
          </view>
          <view @click="onNavToCharge" class="item">
            <image src="../../../static/img/mine/Deposit.png"></image>
            <view class="text fz10">Deposit</view>
          </view>
          <view @click="onNavToCharge" class="item">
            <image src="../../../static/img/mine/Deposit.png"></image>
            <view class="text fz10">Withdraw</view>
          </view>
          <view @click="handleOnNavVIP" class="item">
            <image src="../../../static/img/mine/VIP.png"></image>
            <view class="text fz10">VIP</view>
          </view>
        </view>
      </view>
    </view>
    <view
      class="card-wrap"
      @click="handleLoginCheck"
      v-for="(child, i) in menuList"
      :key="i"
    >
      <view class="card-title fz16">{{ child.title }}</view>
      <view class="card-container">
        <view
          class="card-item"
          @click="childInner.handler"
          v-for="(childInner, j) in child.list"
          :key="j"
        >
          <template v-if="!childInner.isButton">
            <view class="card-left"
              ><image class="card-icon" :src="childInner.icon"></image>
              <view class="card-text fc3 fz14">{{ childInner.title }}</view>
            </view>
            <view class="card-right">
              <view v-if="childInner.extra" class="card-text ml20 fc3 fz14">{{
                childInner.extra
              }}</view>
              <image
                class="card-icon"
                src="../../../static/img/mine/arrow-r.png"
              ></image></view
          ></template>
          <common-button v-if="childInner.isButton && userInfo.loginName">{{
            childInner.title
          }}</common-button>
        </view>
      </view>
    </view>
    <!-- <common-footer /> -->
    <custom-tabbar></custom-tabbar>
  </view>
</template>

<script lang="js">
import { requestUserCoinList, requestUserCurrentCoin } from "../../../api/pocket.js";
import { handleRequestMessageCount } from "../../../api/message.js";
import { mapGetters } from 'vuex';
import profileIcon from '../../../static/img/mine/Profile.png';
import transactionIcon from '../../../static/img/mine/Transaction Recorsd.png'
import favoritesIcon from '../../../static/img/mine/My favorites.png';
import cardsIcon from '../../../static/img/mine/Cards.png';
import addressIcon from '../../../static/img/mine/Address Management.png';
import couponIcon from '../../../static/img/mine/Coupon Center.png';
import promotionIcon from '../../../static/img/mine/Promotions.png';
import referralIcon from '../../../static/img/mine/Referral Bonus.png';
import affiliateIcon from '../../../static/img/mine/Affiliate.png';
import eventSettingIcon from '../../../static/img/mine/Event Settings.png';
import resultsIcon from '../../../static/img/mine/Results.png';
import tutorialIcon from '../../../static/img/mine/Tutorial.png';
import gameRulesIcon from '../../../static/img/mine/Game Rules.png'
import langIcon from '../../../static/img/mine/Language.png'
import timezoneIcon from '../../../static/img/mine/Timezone Settings.png';
import servicesIcon from '../../../static/img/mine/7 Services.png';
import termsIcon from '../../../static/img/mine/Terms & Conditions.png'
import aboutIcon from '../../../static/img/mine/About Us.png'
export default {
  data() {
    return {
      loading: false,
      coinsShow: false,
      coinList: [],
      loadingIndex: null,
      mesCount: 0,
      istrans:true,
      themeList:[
        {title:'浅色',code:'light'},{title:'深色',code:'dark'}
      ],
      menuList:[
        {title:'General',list:[
          {icon:profileIcon,title:"Profile",handler:()=>{
              this.handleOnNavMine()
          },
        },    {icon:transactionIcon,title:"Transaction Record",handler:()=>{
              console.log(33);
          },
        },    {icon:favoritesIcon,title:"My favorites",handler:()=>{
              console.log(33);
          },
        },    {icon:cardsIcon,title:"Cards",handler:()=>{
             this.handleNavToCard()
          },
        },    {icon:addressIcon,title:"Address Management",handler:()=>{
             this.handleAddressManage()
          },
        },    {icon:couponIcon,title:"Coupon Center",handler:()=>{
              console.log(33);
          },
        },    {icon:promotionIcon,title:"Promotions",handler:()=>{
             this.handleActivity()
          },
        },    {icon:referralIcon,title:"Referral Bonus",handler:()=>{
              this.handleShare()
          },
        },    {icon:affiliateIcon,title:"Affiliate",handler:()=>{
             this.handleCooperation()
          },
        }
        ]},
        {title:'Sports',list:[{icon:eventSettingIcon,title:"Event Settings",handler:()=>{
              this.handleSetting()
          },
        },{icon:resultsIcon,title:"Results",handler:()=>{
              this.handleOnResults()
          },

        },{icon:tutorialIcon,title:"Tutorial",handler:()=>{
              this.handleSimulation()
          },
        },{icon:gameRulesIcon,title:"Game Rules",handler:()=>{
              this.handleRules()
          },
        }]},
        {title:'System',list:[{icon:langIcon,title:"Language",extra:'ch_CN',handler:()=>{
              this.handleonLanguage()
          },
        },{icon:timezoneIcon,title:"Timezone Settings",extra:'GNT+08:00',handler:()=>{
     this.handleonLTimeZone()
          },
        }]},
        {title:'Services',list:[{icon:servicesIcon,title:"24/7 Services",handler:()=>{
              console.log(33);
          },
        },{icon:termsIcon,title:"Terms & Conditions",handler:()=>{
              console.log(33);
          },
        },{icon:aboutIcon,title:"About Us",handler:()=>{
              console.log(33);
          },
        },{icon:null,title:"Log Out",isButton:true,handler:()=>{
          this.handleLoginOut()
          },
        }]}
      ]
    };
  },
onShow(){
  uni.hideTabBar();
  if(!this.loaded)return;
  if(!this.userInfo.id) return
  this.handleRequestMesCount();
  this.handleRequestCoinList();

},
onPageScroll(e) {
    const { scrollTop } = e;
    let scrollStep = scrollTop - this.oldScroll;
    this.oldScroll = scrollTop;
    if (scrollStep > 0) {
      this.$store.commit("app/SET_TABBAR_HIDE", true);
    } else {
      this.$store.commit("app/SET_TABBAR_HIDE", false);
    }
    if (scrollTop > 0) {
      if (scrollTop <= this.statusBarHeight) {
        this.statusbarPadding = scrollTop;
      }
    } else {
      this.statusbarPadding = 0;
    }

    if(scrollTop>=200){

      this.istrans=false
    }else{

      this.istrans=true
    }
  },
//   created() {  console.log(444);
// 	//监听当前窗口显示
// 	currentWebview.addEventListener('show',e=>{
// 		console.log('search show');
// 	})
// },
// beforeDestroy() {
// 	//移除监听事件
// 	currentWebview.removeEventListener('show',e=>{})
// },
  mounted() {},
  computed: {
     loaded() {
      return this.$store.state.app.loaded;
    },
    userInfo() {
      return this.$store.state.user.userInfo;
    },
    filterList() {
      return this.coinList.filter((item) => item.display);
    },
    currentTheme(){
      return this.$store.state.theme
    },
    ...mapGetters('theme', ['theme'])
  },
  methods: {
    handleRequestMesCount(language, userId) {
      handleRequestMessageCount({
        language: language ? language : this.userInfo.language,
        userId: userId ? userId : this.userInfo.id,
      }).then((res) => {
        const { code, data } = res;

        if (code != 200) return;
        let hotList = [...this.$store.state.app.tabHotList];
        if (data.count != 0) {
          hotList[4].hot = true;
          this.$store.commit("app/SET_TABHOT_LIST", hotList);
        } else {
          hotList[4].hot = false;
          this.$store.commit("app/SET_TABHOT_LIST", hotList);
        }
        this.mesCount = data.count;
      });
    },
    handleRequestCoinList(language, userId) {
      requestUserCoinList({
        language: language ? language : this.userInfo.language,
        userId: userId ? userId : this.userInfo.id,
      }).then((res) => {
        const { code, data } = res;
        if (code != 200) return;
        this.coinList = data;
        this.$store.commit("pocket/SET_COIN_LIST", data);
      });
    },

    onClickLeft() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/messageCenter/messageCenter",
      });
    },
    customerService() {
      this.$router.push("/customerService");
    },
    handleLoginCheck() {
      // console.log('checkLogin');

      // if(!this.userInfo.id){
      //   console.log(e);
      // }
      // if (!userInfo) {
      //   uni.navigateTo({
      //     url: "/pages/login/login?flag=login",
      //   });
      // }
    },
    handleGoLogin() {
      uni.navigateTo({
        url: "/pages/login/login?flag=login",
      });
    },
    handleGoRegister() {
      uni.navigateTo({
        url: "/pages/login/login?flag=register",
      });
    },
    rulesTerms() {
      this.$router.push("/information/rulesTerms");
    },
    aboutUs() {
      this.$router.push("/information/aboutUs");
    },

    onNavToPocket() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/pocket/pocket",
      });
    },
    onNavToCharge() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/pocket/chargeCoin/chargeCoin",
      });
    },
    onNavToBonus() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/bonusExchange/bonusExchange",
      });
    },
    handleOnOpenCoins(e) {
      this.coinsShow = !this.coinsShow;
    },
    handleOnNavVIP() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/vip/vip",
      });
    },
    handleOnNavMine() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/mineInfo/mineInfo",
      });
    },
    handleonLanguage() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/languagechange/languagechange",
      });
    },
    handleonLTimeZone() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/timeZoneSelection/timeZoneSelection",
      });
    },
    handleOnResults() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/resultQuery/resultQuery",
      });
    },
    handleLoginOut() {
      uni.clearStorageSync();
      this.$store.commit("user/SET_USERINFO", {});
      uni.reLaunch({
        url: "/pages/login/login",
      });
    },
    handleRules() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/gameplayRules/gameplayRules",
      });
    },
    handleSimulation() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/simulationGameplay/simulationGameplay",
      });
    },
    handleCooperation() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/cooperation/cooperation",
      });
    },
    handleSetting(){
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/eventSetting/eventSetting",
      });
    },
    handleActivity() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/activity/activity",
      });
    },
    handleShare() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/share/share",
      });
    },
    handleNavToCard() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/cardManagement/cardManagement",
      });
    },
    handleAddressManage(){
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/addressManage/addressManage",
      });
    },
    handleSetCoin(payload, index) {
      console.log(payload);
      if (index == 0 || this.loading) return;
      this.loading = true;
      this.loadingIndex = index;
      requestUserCurrentCoin({ currency: payload.currencyCode }).then((res) => {
        console.log(res);
        this.loading = false;
        this.loadingIndex = null;
        const { code } = res;
        if (code != 200) return;
        this.handleRequestCoinList();
      });
    },
    handleChangeTheme(payload){
      console.log(payload.code);
      this.$store.commit("theme/SET_THEME", payload.code);
    }
  },
};
</script>

<style lang="scss" scoped>
.page-wrap {
  padding-bottom: 240upx;
  // background-color: $uni-bg-color;
  .nav-img {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    image {
      transition: linear all 0.2s;
    }
    .mesCount {
      position: absolute;
      background-color: $uni-color-error;
      color: white;
      padding: 0 4upx;
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: 24upx;
      height: 26upx;
      border-radius: 20upx;
      right: -20upx;
      top: -2upx;
      .text {
        line-height: 20upx;
        transform: scale(0.83);
      }
    }
  }
  .nav-img:last-of-type {
    image {
      height: 48upx;
      width: 48upx;
    }
  }
  .top-bg {
    width: 100%;
    display: flex;
    flex-direction: column;
    padding-top: calc((var(--status-bar-height) + 90upx));
    .bg_wrap {
      position: absolute;
      width: 100%;
      height: calc((var(--status-bar-height) + 526upx));
      background-image: url("../../../static/img/mine/top-bg.png");
      background-size: cover;
      background-position: center;
      top: 0;
      z-index: 0;
    }
    .personInfo {
      display: flex;
      flex-direction: column;
      padding-top: 30upx;
      z-index: 1;
      .personInfo_top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-direction: row;
        .personInfo_top_l {
          display: flex;
          align-items: center;
          margin-left: 40upx;
          flex-direction: row;
          .avatar_wrap {
            border-radius: 50%;
            width: 80upx;
            height: 80upx;
            border: 2upx solid $uni-text-color-inverse;
            display: flex;
            justify-content: center;
            align-items: center;
            .avatar_img {
              width: 80upx;
              height: 80upx;
              background-color: $uni-color-primary;
              border-radius: 50%;
              display: flex;
              justify-content: center;
              align-items: center;
              color: white;
            }
          }
          .avatar_text_wrap {
            display: flex;
            flex-direction: column;
            margin-left: 16upx;
            .avatar_text_top {
              color: $uni-text-color-inverse;
              margin-bottom: 16upx;
            }
            .avatar_text_bottom {
              display: flex;
              align-items: center;
              flex-direction: row;
              color: $uni-text-color-inverse;
              .avatar_text_bottom_tip {
                margin-left: 16upx;
                border-radius: 2upx;
                border: 1upx solid $uni-text-color-inverse;
                padding: 8upx 12upx;
                box-sizing: border-box;
              }
              // .avatar_text_bottom_tip {
              image {
                margin-left: 10upx;
                width: 72upx;
                height: 34upx;
              }
              // }
            }
          }
        }
        .personInfo_top_r {
          .exchange_wrap {
            display: flex;
            align-items: center;
            flex-direction: column;
            // width: 195upx;
            // height: 140upx;
            margin-right: 39upx;
            color: $uni-text-color-inverse;
            image {
              width: 90upx;
              height: 90upx;
              margin-bottom: 4upx;
            }
          }
        }
      }
    }
    .handler_wrap {
      width: 670upx;
      border-radius: 16upx;
      margin: 0 auto;
      backdrop-filter: blur(12upx);
      margin-top: 24upx;
      background-color: rgba(255, 255, 255, 0.86);
      box-shadow: 0 2upx 20upx 0 rgba(0, 0, 0, 0.06);
      z-index: 2;
      .personInfo_bottom {
        width: 100%;
        position: relative;
        background-color: rgba(250, 250, 250, 0.6);
        height: 120upx;
        display: flex;
        align-items: center;
        border-top-left-radius: 16upx;
        border-top-right-radius: 16upx;
        .personInfo_bottom-wrap {
          display: flex;
          align-items: center;
          // margin-left: 48upx;
          margin-left: 40upx;
          height: 72upx;
          padding: 8upx 20upx;
          flex-direction: row;
          width: 298upx;
          box-sizing: border-box;
          border-radius: 36upx;
          background-color: rgba(121, 148, 190, 0.08);
          .coin_logo {
            width: 40upx;
            height: 40upx;
            margin-right: 10upx;
          }
          .personInfo_bottom_text_wrap {
            display: flex;
            flex-direction: column;
            margin: 0 10upx;
            flex: 1;
            .personInfo_bottom_text_wrap_top {
              color: $uni-color-primary;
            }
            .personInfo_bottom_text_wrap_bottom {
              display: flex;
              flex-direction: column;
              height: 24upx;
              overflow: hidden;
              min-width: 68upx;
              margin-top: 10upx;
              .swiper-item {
                height: 24upx;
                display: flex;
                align-items: center;
                flex-direction: row;
                .swiper-icon {
                  width: 24upx;
                  height: 24upx;
                }
                .text {
                  flex: 1;
                  margin-left: 4upx;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                  margin-left: 4upx;
                }
              }
            }
          }
          .personInfo_bottom_btn {
            margin-left: 20upx;
            display: flex;
            align-items: center;
            justify-content: center;
            image {
              width: 36upx;
              height: 36upx;
              transition: linear all 0.1s;
            }
            &.active {
              image {
                transform: rotate(45deg);
              }
            }
          }
        }
        .coins-wrap {
          height: 0;
          overflow: hidden;
          transition: linear height 0.2s;
          width: 100%;
          position: absolute;
          top: 120upx;
          background-color: $uni-bg-color;
          z-index: 999;
          border-radius: 16upx;
          box-shadow: 0 8upx 16upx 0 rgba(0, 0, 0, 0.1);
          padding: 0upx;
          box-sizing: border-box;
          // margin: 0 auto;
          .coins-item {
            position: relative;
            height: 90upx;
            display: flex;
            align-items: center;
            width: 100%;
            border-radius: 16upx;
            margin-bottom: 20upx;
            background-color: #fafafa;
            height: 128upx;
            .coins-item-content {
              width: 100%;
              display: flex;
              justify-content: space-between;
              padding: 0 28upx;
              box-sizing: border-box;
              .coins-item-content-l {
                display: flex;
                align-items: center;
                image {
                  width: 40upx;
                  height: 40upx;
                  margin-right: 20upx;
                }
                .coins-item-content-l-tip {
                  margin-left: 15upx;
                  display: flex;
                  flex-direction: column;
                  .tip-top {
                    display: flex;
                    align-items: center;
                    font-weight: 600;
                    .tip-top-tips {
                      font-weight: 500;
                      margin-left: 8upx;
                      color: rgba(153, 153, 153, 1);
                    }
                  }
                  .tip-bottom {
                    margin-top: 6upx;
                  }
                }
              }
              .coins-item-content-r {
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
                .switch-mask {
                  width: 100%;
                  height: 100%;
                  position: absolute;
                  left: 0;
                  top: 0;
                  z-index: 99;
                }
              }
            }
            &.active {
              background-color: rgba(25, 116, 254, 0.08);
              border: 0.5px solid rgba(25, 116, 254, 0.3);
              box-sizing: border-box;
              // color: white;
              .tip-top-tips {
                // color: white !important;
              }
            }
          }
          .coins-item:last-of-type {
            margin-bottom: 0;
          }
          &.active {
            height: auto;
            padding: 32upx;
          }
        }
      }
      .queit-entry {
        display: flex;
        justify-content: space-between;
        height: 180upx;
        align-items: center;
        flex: 1;
        flex-direction: row;
        .item {
          // height: 90upx;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          width: 25%;
          image {
            width: 80upx;
            height: 80upx;
          }
          .text {
            margin-top: 12upx;
          }
        }
      }
    }
  }

  .btn-group {
    display: flex;
    align-items: center;
    margin: 0 40upx 30upx;
    padding-top: 60upx;
    flex-direction: row;
    z-index: 1;
    view {
      min-width: 132upx;
      height: 56upx;
      line-height: 56upx;
      text-align: center;
      border-radius: 16upx;
      font-size: 12upx;
    }

    .login-btn {
      border: 2upx solid $uni-text-color-inverse;
      color: $uni-text-color-inverse;
    }

    .register-btn {
      background-color: $uni-text-color-inverse;
      border: 2upx solid $uni-color-primary;
      color: $uni-color-primary;
      margin-left: 24upx;
    }
  }
  .login-tips {
    z-index: 1;
    margin-left: 40upx;
    color: $uni-text-color-inverse;
    line-height: 40upx;
  }

  .card-wrap {
    background-color: $uni-text-color-inverse;
    margin: 40upx 0;
    padding-bottom: 20upx;
    border-radius: 30upx;
    .card-title {
      color: #333;
      height: 90upx;
      line-height: 90upx;
      padding: 0 40upx;
    }
    .card-container {
      display: flex;
      flex-direction: column;
      .card-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 26upx 42upx;
        flex-direction: row;
        .card-left {
          display: flex;
          align-items: center;
          flex-direction: row;
          .card-icon {
            width: 48upx;
            height: 48upx;
            margin-right: 16upx;
          }
        }
        .card-right {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: row;
          .card-text {
            vertical-align: middle;
            margin-right: 10upx;
          }
          .card-icon {
            width: 24upx;
            height: 24upx;
          }
          .theme-wrap {
            display: flex;
            align-items: center;
            background-color: $uni-text-color-grey;
            border-radius: 20upx;
            height: 60upx;
            padding: 0 10upx;
            justify-content: space-around;

            .theme-item {
              height: 46upx;
              padding: 0 30upx;
              display: flex;
              align-items: center;
              justify-content: center;
              color: $uni-text-color;
              border-radius: 20upx;
              background-color: white;

              &.active {
                background-color: $uni-color-primary;
                color: $uni-bg-color-grey;
              }
            }
            .theme-item:first-of-type {
              margin-right: 10upx;
            }
          }
        }
      }
    }
    .van-cell__value {
      color: #333;
    }
  }
}
.ml40 {
  margin-left: 80upx;
}
.v-move {
  transition: all 0.3s ease;
}
</style>
