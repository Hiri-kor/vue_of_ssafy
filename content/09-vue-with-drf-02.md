## 학습 시작 & 학습 목표

> **사용자 인증을 구현할 때, 프론트엔드(Vue)와 백엔드(DRF)는 각각 어떤 역할을 나눠 맡아야 할까요?**

1. **DRF**: 사용자 정보를 검증하고, 안전한 토큰을 발급하며, 어떤 요청이 허가되는지 권한 규칙을 정합니다.
2. **Vue**: 로그인 폼을 제공하고, 발급받은 토큰을 저장하며, 보호된 요청을 보낼 때 토큰을 함께 전송합니다.

- 프론트엔드와 백엔드의 역할을 이해하고, 인증 과정을 학습합니다.
- 인증 후 사용자별로 권한을 확인하는 방법도 알아봅니다.

### 학습 목표

- DRF의 토큰 기반 인증 시스템의 동작 방식을 이해한다.
- dj-rest-auth를 사용하여 인증 관련 API 엔드포인트를 구성한다.
- 로그인 API 요청을 통해 DRF로부터 인증 토큰을 발급받는다.
- 발급받은 토큰을 Authorization 헤더에 담아 요청을 보낸다.
- DRF의 권한(Permission) 개념과 401, 403 에러를 이해한다.
- `@permission_classes`로 특정 view에 대한 접근 권한을 설정한다.
- 게시글 등 데이터를 생성할 때 현재 인증된 사용자와 연결한다.

### 목차

| 인증 with DRF | 권한 with DRF |
|---|---|
| 인증<br>인증 정책 설정<br>Token 인증 설정<br>Dj-Rest-Auth 라이브러리<br>Token 발급 및 활용 | 권한 정책 설정<br>IsAuthenticated 설정 |

## 사전 준비

### 사전 준비 (1/4) — Article과 User 관계 설정

- 게시글에 작성자를 연결하기 위해 `user` 필드의 주석을 해제합니다.

```python
# articles/models.py

class Article(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE
    )
    title = models.CharField(max_length=100)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
```

### 사전 준비 (2/4) — Serializer 수정

- `read_only_fields` 주석 해제
- **read_only_fields** — 사용자가 직접 수정하면 안 되는 필드 (유효성 검사에서 제외되고 응답에는 포함됨)

```python
# articles/serializers.py

class ArticleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Article
        fields = '__all__'
        read_only_fields = ('user',)
```

### 사전 준비 (3/4) — 게시글 생성 시 작성자 저장

- 게시글을 저장할 때 현재 요청을 보낸 사용자를 작성자로 함께 저장합니다.

```python
# articles/views.py

    elif request.method == 'POST':
        serializer = ArticleSerializer(data=request.data)
        if serializer.is_valid(raise_exception=True):
            # serializer.save()
            serializer.save(user=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
```

### 사전 준비 (4/4) — DB 초기화

- `db.sqlite3` 파일과 migrations 파일(accounts의 `0001_initial.py` 등)을 삭제한 뒤 다시 migrate 진행
- 제공된 fixtures(`articles.json`)에는 user 정보가 없으므로 **loaddata 불가**

```bash
$ python manage.py makemigrations
$ python manage.py migrate
```

::: note 왜 DB를 새로 만들까?
- 기존 게시글에는 작성자 정보가 없습니다.
- `user`는 비워 둘 수 없는 칼럼이라, makemigrations 단계에서 기존 데이터에 넣을 기본값을 요구합니다.
- 그래서 DB를 새로 만들어 진행합니다.
:::

::: warn 초기화 직후 목록 조회는 404
초기화 후에는 게시글이 0개이므로, 목록 조회(`get_list_or_404`)는 **404**를 응답합니다.
아래 "Token 활용"에서 게시글을 작성한 뒤 확인합니다.
:::

## 인증

### [복습] 인증의 필요성

- 쿠키와 세션으로 상태를 유지할 수는 있지만, 그것만으로는 **사용자가 누구인지 식별하지 못함**
- ➤ 사용자를 식별하는 과정인 **인증(Authentication)** 이 필요
- 다양한 인증 방법: 아이디/비밀번호, 소셜 로그인(OAuth), 생체 인증 등
- Django는 이를 위해 **Django Authentication System**을 제공

### DRF에서의 인증

- 인증은 항상 **view 함수 시작 시, 다른 코드보다 먼저 실행**됨
- 수신된 요청을 해당 요청의 사용자 또는 서명된 토큰(token)과 같은 **자격 증명(credentials)과 연결**하는 메커니즘
- 이후 **권한 및 제한 정책**이 인증이 완료된 자격 증명을 확인해 요청 허용 여부를 결정

**권한 (Permissions)** — 요청에 대한 접근 허용 또는 거부 여부를 결정

::: tip 인증은 '누구인지'만 확인
인증 자체로는 들어오는 요청을 허용하거나 거부할 수 없습니다.
단순히 요청에 사용된 **자격 증명만 식별**합니다. 허용/거부는 권한이 결정합니다.
:::

### 승인되지 않은 응답 및 금지된 응답

**401 Unauthorized** — 요청에 유효한 인증 자격 증명이 없어 사용자를 식별할 수 없음 (누구인지 증명할 자료가 없음)

**403 Forbidden (Permission Denied)** — 요청이 서버에 전달됐지만 권한 때문에 거절됨. 서버는 요청한 사람이 **누구인지 알고 있음**

::: note 인증 방식에 따라 응답 코드가 다름
- 이 수업은 **Token 인증**을 사용하므로, 로그인하지 않은 요청은 **401**로 응답합니다.
- Session 인증만 사용하는 프로젝트는 같은 상황에서 **403**으로 응답합니다.
:::

### 401 vs 403 판단 흐름

요청 → **① 인증 단계: 누구인가?** → **② 권한 단계: 해도 되는가?** → 결과

| 요청 | ① 인증 단계 | ② 권한 단계 | 결과 |
|---|---|---|---|
| Authorization 헤더 없음 | 익명 사용자로 통과 | IsAuthenticated에서 거부 | **401** Unauthorized |
| 잘못된 토큰 | 인증 단계에서 바로 거부 | - | **401** Invalid token |
| 올바른 토큰 (일반 사용자) | 통과 | IsAdminUser에서 거부 | **403** Forbidden |
| 올바른 토큰 | 통과 | IsAuthenticated 통과 | view 실행 (200 / 201) |

::: key 비유 — 회사 출입
- **401**: 출입증이 없거나 위조됨 → "누구신지 확인이 안 됩니다"
- **403**: 출입증으로 누구인지는 확인됨 → 하지만 서버실에 들어갈 권한은 없음
:::

> ※ 뒤의 IsAdminUser 실습에서 로그인한 일반 사용자는 403, 헤더를 빼면 401을 직접 확인합니다.

## 인증 정책 설정

### 인증 정책 설정 방법 2가지

1. 전역 설정
2. View 함수별 설정

### 1. 전역 설정

- `DEFAULT_AUTHENTICATION_CLASSES`를 사용
- 기본값은 `SessionAuthentication`과 `BasicAuthentication`

```python
# settings.py

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.BasicAuthentication',
        'rest_framework.authentication.TokenAuthentication',
    ]
}
```

::: tip Session 인증 vs Token 인증
- **Session**: 브라우저 쿠키(`sessionid`)로 인증 → POST 등 요청에는 CSRF 토큰도 필요
- **Token**: 헤더에 토큰을 직접 담아 보냄 → 쿠키·CSRF 처리가 필요 없음
- ➤ Vue(5173)와 Django(8000)처럼 **출처가 다른 프로젝트에는 Token 인증이 적합**
:::

### 2. View 함수별 설정

- `authentication_classes` 데코레이터를 사용

```python
# articles/views.py

from rest_framework.decorators import authentication_classes
from rest_framework.authentication import TokenAuthentication, BasicAuthentication


@api_view(['GET', 'POST'])
@authentication_classes([TokenAuthentication, BasicAuthentication])
def article_list(request):
    pass
```

**데코레이터 (Decorator)** — 기존 함수를 감싸서 특별한 기능을 추가하는 함수

### DRF가 제공하는 인증 체계

| 인증 클래스 | 설명 |
|---|---|
| BasicAuthentication | username/password를 Base64로 인코딩해 Authorization 헤더에 담음 |
| **TokenAuthentication ✓** | 로그인 시 발급받은 토큰을 헤더에 담음 (**수업에서 사용**) |
| SessionAuthentication | `sessionid` 쿠키로 인증 |
| RemoteUserAuthentication | 외부 시스템(웹 서버 등)의 인증 결과를 신뢰 |

### TokenAuthentication

- token 기반 HTTP 인증 체계
- 로그인 시 발급받은 고유 토큰을 Authorization 헤더에 담아 인증
- 기본 데스크톱 및 모바일 클라이언트와 같은 **클라이언트-서버 설정에 적합**
- ➤ 서버가 인증된 사용자에게 토큰을 발급하고, 사용자는 **매 요청마다 발급받은 토큰을 요청과 함께 보내** 인증 과정을 거침

**token** — 인증 후 발급되는, 사용자의 신원이나 권한을 증명하는 값

## Token 인증 설정

### 1. 인증 클래스 설정

- `TokenAuthentication` 활성화 코드 주석 해제 (권한 설정 부분은 아직 주석 유지)

```python
# my_api/settings.py

REST_FRAMEWORK = {
    # Authentication
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.TokenAuthentication',
    ],
    # permission
    # 'DEFAULT_PERMISSION_CLASSES': [
    #     'rest_framework.permissions.AllowAny',
    # ],
}
```

### 2. INSTALLED_APPS 추가

```python
# my_api/settings.py

INSTALLED_APPS = [
    ...,
    'rest_framework.authtoken',
]
```

### 3. Migrate 진행

```bash
$ python manage.py migrate
```

- `authtoken.0001_initial` ~ `authtoken.0004_...` 마이그레이션이 적용되며 토큰 테이블이 생성됨

### 토큰 인증 과정

| 순서 | 방향 | 내용 |
|---|---|---|
| 1 | 클라이언트 → 서버 | 사용자 로그인 |
| 2 | 서버 | DB에서 사용자 확인 |
| 3 | 서버 | Token 발급 |
| 4 | 서버 → 클라이언트 | 응답 (+ Token) |
| 5 | 클라이언트 → 서버 | 데이터 요청 (+ Token) |
| 6 | 서버 | Token 검증 |
| 7 | 서버 → 클라이언트 | 응답 (+ 데이터) |

## Dj-Rest-Auth 라이브러리

### Dj-Rest-Auth

- 회원가입, 로그인/로그아웃, 비밀번호 재설정, 소셜 로그인 등 **인증 관련 기능을 API 엔드포인트로 제공**하는 라이브러리
- Django의 기본 인증 시스템(`django.contrib.auth`)을 대체하는 것이 아니라, **그 위에서 확장**하여 인증 기능을 RESTful API로 제공

### Dj-Rest-Auth 설치 및 적용

```bash
$ pip install dj-rest-auth   # 스켈레톤 프로젝트에는 이미 설치되어 있음
```

```python
# my_api/settings.py

INSTALLED_APPS = [
    ...,
    'dj_rest_auth',
]
```

```python
# my_api/urls.py

urlpatterns = [
    ...,
    path('accounts/', include('dj_rest_auth.urls')),
]
```

### Dj-Rest-Auth의 Registration(회원가입) 기능 추가 설정 (1/4)

- dj-rest-auth는 회원가입 **API 인터페이스**만 제공하고, 실제 회원가입 로직은 추가 라이브러리(django-allauth)가 담당

```bash
$ pip install 'dj-rest-auth[with-social]'
```

### Registration 기능 추가 설정 (2/4)

```python
# my_api/settings.py

INSTALLED_APPS = [
    ...,
    'django.contrib.sites',
    'allauth',
    'allauth.account',
    'allauth.socialaccount',
    'dj_rest_auth.registration',
]

SITE_ID = 1
```

::: tip SITE_ID
- 하나의 Django 프로젝트가 여러 사이트를 운영할 수 있도록, DB의 **Site 테이블 ID로 주소 정보를 찾을 때** 사용합니다.
- `django.contrib.sites` 앱이 `django_site` 테이블을 생성합니다.
:::

### Registration 기능 추가 설정 (3/4)

```python
# my_api/settings.py

MIDDLEWARE = [
    ...,
    'allauth.account.middleware.AccountMiddleware',
]
```

```python
# my_api/urls.py

urlpatterns = [
    ...,
    path('accounts/', include('dj_rest_auth.urls')),
    path('accounts/signup/', include('dj_rest_auth.registration.urls')),
]
```

### Registration 기능 추가 설정 (4/4)

```bash
$ python manage.py migrate
```

::: code my_api/settings.py

::: code my_api/urls.py

## Token 발급 및 활용

### Token 발급 (1/4) — 추가된 URL 목록 확인

- `http://127.0.0.1:8000/accounts/`에 접속하면 404 페이지에서 dj-rest-auth가 추가한 URL을 확인할 수 있음

| URL | 기능 |
|---|---|
| `accounts/password/reset/` | 비밀번호 재설정 |
| `accounts/password/reset/confirm/` | 비밀번호 재설정 확인 |
| `accounts/login/` | 로그인 |
| `accounts/logout/` | 로그아웃 |
| `accounts/user/` | 사용자 정보 |
| `accounts/password/change/` | 비밀번호 변경 |
| `accounts/signup/` | 회원가입 |

### Token 발급 (2/4) — 회원가입

- `http://127.0.0.1:8000/accounts/signup/`에서 `username`, `email`, `password1`, `password2`를 입력해 회원가입 진행

### Token 발급 (3/4) — 로그인

- `http://127.0.0.1:8000/accounts/login/`에서 로그인 진행

### Token 발급 (4/4) — 발급된 Token 확인

- 로그인에 성공하면 응답으로 Token이 발급됨

```json
{
    "key": "83e41d..."
}
```

- ➤ 이 Token을 **Vue에서 별도로 저장**하여 **매 요청마다 함께 보내야** 합니다.

::: tip Token의 유효 기간
- DRF 기본 Token은 **만료 시간이 없어** 로그아웃 전까지 유효합니다.
- 로그아웃(`accounts/logout/`)하면 DB에서 Token이 삭제되므로, 같은 토큰으로 요청하면 **401 (Invalid token)** 이 응답됩니다.
- 토큰은 비밀번호와 같으므로 실제 서비스에서는 반드시 **HTTPS로만 전송**합니다.
:::

### Token 활용 (1/2) — 게시글 작성 요청

- Postman으로 `POST http://127.0.0.1:8000/api/v1/articles/` 요청
- Body → form-data에 `title`, `content` 입력

::: warn Headers 없이 보내면 500 에러
토큰 없이 보내면 요청은 익명 사용자(AnonymousUser)로 처리되고, 익명 사용자는 `user`로 저장할 수 없어 **500 에러**가 발생합니다.

`Cannot assign "<AnonymousUser>": "Article.user" must be a "User" instance.`

➤ 로그인한 사용자만 작성하도록 막는 것이 뒤에서 배울 **권한 설정**입니다.
:::

### Token 활용 (2/2) — Authorization 헤더에 Token 담기

- Headers에 Key `Authorization`, Value `Token <토큰값>` 입력 후 요청
- **201 Created** 응답, 응답 데이터에 `"user": 1`이 포함되어 작성자가 저장된 것을 확인

### 클라이언트가 Token으로 인증 받는 방법

1. `"Authorization"` HTTP Header에 포함
2. 키 앞에는 문자열 `"Token"`이 와야 하며, 공백으로 두 문자열을 구분

```text
Authorization: Token 9944b09199c62bcf9418ad846dd0e4bbdfc6ee4b
```

::: warn "Token" 뒤의 공백은 필수
공백이 없으면 토큰이 없는 요청(익명 사용자)으로 처리됩니다.
권한 설정 후에는 `401 "Authentication credentials were not provided."`가 응답되므로,
이 메시지가 보이면 **공백부터 확인**합니다.
:::

### 발급받은 Token 데이터 확인

- DB의 `authtoken_token` 테이블에서 확인 (`key`, `created`, `user_id`)
- ➤ 발급받은 Token을 **인증이 필요한 요청마다** 함께 보내야 합니다.

## 권한 정책 설정

### 권한 정책 설정 방법 2가지

1. 전역 설정
2. View 함수별 설정

### 1. 전역 설정

- `DEFAULT_PERMISSION_CLASSES`를 사용
- 기본값은 `AllowAny` (제한 없이 모든 요청 허용)

```python
# settings.py

REST_FRAMEWORK = {
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticated',
    ],
}
```

### 2. View 함수별 설정

- `permission_classes` 데코레이터를 사용

```python
# articles/views.py

from rest_framework.decorators import permission_classes
from rest_framework.permissions import IsAuthenticated


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def article_list(request):
    pass
```

### DRF가 제공하는 권한 정책

| 권한 클래스 | 설명 |
|---|---|
| IsAuthenticated | 인증된 사용자만 허용 |
| IsAdminUser | 관리자(`is_staff=True`)만 허용 |
| IsAuthenticatedOrReadOnly | 비인증 사용자는 읽기만 허용 |
| AllowAny | 모든 요청 허용 |
| … | |

### 1. IsAuthenticated

- 인증된 사용자만 접근을 허용하는 권한 클래스
- 인증되지 않은 사용자의 모든 요청을 거부
- 특징
  - `request.user`가 존재하고 인증된 상태인지 확인
  - 보호해야 할 중요한 데이터나 리소스에 적합 (예: 회원 전용 페이지, 결제, 프로필 수정 등)

### 2. IsAdminUser

- 관리자(`is_staff=True`) 권한을 가진 사용자만 접근을 허용하는 권한 클래스
- 일반 사용자와 비인증 사용자의 모든 요청을 거부
- 특징
  - `request.user.is_staff` 속성 값이 `True`인지 확인하여 권한을 검사
  - 회원 목록 조회, 데이터 통계 등 사이트 관리자에게만 노출되어야 하는 민감한 API에 적합

### 3. IsAuthenticatedOrReadOnly

- 비인증 사용자는 읽기만 허용하고, 인증된 사용자는 모든 요청(읽기/쓰기)을 허용하는 권한 클래스
- 특징
  - 요청 메서드가 `GET`, `HEAD`, `OPTIONS`와 같은 **안전한 메서드**일 경우 무조건 허용하고, 그 외 메서드(`POST`, `PUT` 등)는 사용자의 인증 여부를 확인
  - 게시글 목록처럼 누구나 볼 수 있지만, 글 작성이나 수정은 회원만 가능한 API에 주로 적용

### 4. AllowAny

- 모든 요청을 무조건 허용하는 권한 클래스
- 인증된 사용자든, 인증되지 않은 사용자든 상관없이 모두에게 접근을 허용
- 특징
  - 권한 검사(Authorization) 로직을 전혀 수행하지 않음
  - API 엔드포인트를 완전히 공개하고 싶을 때 사용
  - 보안이 필요한 리소스에는 부적합하므로, 회원가입, 로그인 또는 공개 게시글 조회 등 공개 API에 주로 적용

## IsAuthenticated 설정

### IsAuthenticated 권한 설정

- `DEFAULT_PERMISSION_CLASSES` 주석 해제
- ➤ 기본적으로 모든 View 함수에 대한 접근을 허용 (`AllowAny`)

```python
# my_api/settings.py

REST_FRAMEWORK = {
    # Authentication
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.TokenAuthentication',
    ],
    # permission
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.AllowAny',
    ],
}
```

### 권한 활용하기 (1/4) — IsAdminUser로 테스트

- 만약 관리자만 전체 게시글 조회가 가능한 권한이 설정되었을 때, 인증된 일반 사용자가 조회 요청을 하면 어떻게 되는지 응답 확인하기
- 테스트를 위해 임시로 관리자 관련 권한 클래스 `IsAdminUser`로 진행

```python
# articles/views.py

from rest_framework.decorators import permission_classes
from rest_framework.permissions import IsAuthenticated, IsAdminUser


@api_view(['GET', 'POST'])
@permission_classes([IsAdminUser])
def article_list(request):
    pass
```

### 권한 활용하기 (2/4) — 응답 확인

- 전체 게시글 조회 요청: `GET http://127.0.0.1:8000/api/v1/articles/`

| 요청 | 응답 |
|---|---|
| 일반 사용자의 Token을 담아 요청 | **403 Forbidden** — `"You do not have permission to perform this action."` |
| Headers의 Authorization 체크 해제 후 요청 | **401 Unauthorized** — `"Authentication credentials were not provided."` |

### 권한 활용하기 (3/4) — IsAuthenticated로 복구

- `IsAdminUser` 삭제 후 `IsAuthenticated` 권한으로 복구

```python
# articles/views.py

from rest_framework.permissions import IsAuthenticated, IsAdminUser


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def article_list(request):
    pass
```

::: code articles/views.py

### 권한 활용하기 (4/4) — Vue에서 확인

- Vue 서버를 켜서 메인 페이지 확인해보기 (`http://localhost:5173`)
- 정상 작동하던 게시글 전체 조회가 작동하지 않음 → **401 status code** 확인

```text
Failed to load resource: the server responded with a status of 401 (Unauthorized)
AxiosError: Request failed with status code 401
```

- 게시글 조회 요청 시 인증에 필요한 수단(token)을 보내지 않고 있으므로 게시글 조회가 불가능해진 것
- ➤ 다음 수업에서 token을 Vue에 저장하고 요청 headers의 Authorization에 담아 게시글 조회 진행 예정

## 실습

| 인증과 권한 - Django |
|---|
| 2785. 개인 블로그 만들기 - back |
| 2788. 개인 블로그 만들기 - CRUD 권한 |
| 3117. TODO 애플리케이션 만들기 - 인증 상태에 따른 페이지 접근 설정 |

## 확인 문제

각 문제에 올바른 답안을 생각해봅시다.

1. 유효한 자격 증명이 없을 때 발생하는 에러는?
   a) 400 Bad Request  b) 401 Unauthorized  c) 403 Forbidden  d) 404 Not Found
2. 인증은 되었지만 접근 권한이 없을 때 발생하는 에러는?
   a) 400 Bad Request  b) 401 Unauthorized  c) 403 Forbidden  d) 404 Not Found
3. DRF에서 토큰 기반 인증을 활성화하는 설정은?
   a) SessionAuthentication  b) BasicAuthentication  c) TokenAuthentication  d) RemoteUserAuthentication
4. dj-rest-auth 라이브러리의 주된 역할은?
   a) 데이터 직렬화  b) 인증 API 엔드포인트 제공  c) CORS 정책 관리  d) 비동기 작업 처리
5. 로그인 성공 시 dj-rest-auth가 반환하는 것은?
   a) 세션 ID  b) 사용자 정보  c) 인증 토큰  d) 성공 메시지
6. 발급받은 토큰을 요청 시 어떤 헤더에 담는가?
   a) Content-Type  b) X-CSRFToken  c) Accept  d) Authorization
7. View 함수에 특정 권한을 설정하는 데코레이터는?
   a) `@api_view`  b) `@permission_classes`  c) `@authentication_classes`  d) `@action`
8. 인증된 사용자만 접근을 허용하는 권한 클래스는?
   a) AllowAny  b) IsAdminUser  c) IsAuthenticatedOrReadOnly  d) IsAuthenticated
9. 비인증 사용자는 읽기만, 인증 사용자는 모든 작업을 허용하는 권한은?
   a) AllowAny  b) IsAdminUser  c) IsAuthenticatedOrReadOnly  d) IsAuthenticated
10. 게시글 생성 시 작성자를 현재 로그인한 유저로 저장하는 방법은?
    a) `serializer.save()`  b) `serializer.save(user=user.pk)`  c) `serializer.save(user=request.user)`  d) `serializer.create(user=request.user)`

<details><summary>정답 및 해설</summary>

**1.** b) 401 Unauthorized **2.** c) 403 Forbidden **3.** c) TokenAuthentication **4.** b) 인증 API 엔드포인트 제공 **5.** c) 인증 토큰 **6.** d) Authorization **7.** b) `@permission_classes` **8.** d) IsAuthenticated **9.** c) IsAuthenticatedOrReadOnly **10.** c) `serializer.save(user=request.user)`

1. 401 에러는 요청에 유효한 인증 자격 증명이 없어 사용자를 식별할 수 없음을 의미합니다.
2. 403 에러는 사용자가 누구인지는 알지만, 해당 리소스에 접근할 권한이 없음을 의미합니다.
3. settings.py의 `DEFAULT_AUTHENTICATION_CLASSES`에 설정하여 토큰 인증을 사용합니다.
4. 회원가입, 로그인, 로그아웃 등 인증 관련 API를 간편하게 구현할 수 있도록 도와줍니다.
5. 로그인 API는 인증 성공의 증표로 고유한 토큰 키(key)를 JSON 형태로 반환합니다.
6. Authorization 헤더에 `Token "key"` 형식으로 토큰을 담아 인증 요청을 보냅니다.
7. 이 데코레이터를 사용하여 특정 View 함수에만 적용될 권한 클래스를 지정할 수 있습니다.
8. IsAuthenticated는 요청을 보낸 사용자가 인증(로그인)된 상태인지 확인합니다.
9. IsAuthenticatedOrReadOnly는 비인증 사용자에게는 읽기만 허용하고, 인증된 사용자에게는 모든 작업을 허용합니다.
10. `save()` 메서드에 추가 인자로 `user=request.user`를 전달하여 작성자를 연결합니다.

</details>

## 활동 정리

### 핵심 키워드

| 개념 | 설명 | 예시 |
|---|---|---|
| 인증 (Authentication) | 요청 사용자의 자격 증명을 식별 | 401: 인증 실패 (자격 증명 없음) |
| 권한 (Permission) | 인증된 사용자의 요청 허용/거부 결정 | 403: 권한 없음 (접근 거부) |
| 토큰 인증 | 발급된 토큰으로 사용자를 인증 | `rest_framework.authtoken` |
| dj-rest-auth | DRF 인증 관련 기능 제공 라이브러리 | 로그인, 회원가입 API 엔드포인트 제공 |
| Authorization 헤더 | 인증 토큰을 담아 서버에 전송 | `Authorization: Token <key>` |
| @permission_classes | View 함수에 특정 권한을 설정 | `@permission_classes([IsAuthenticated])` |
| IsAuthenticated | 인증된 사용자만 접근을 허용 | 비인증 사용자 요청은 401 반환 |

### 오늘 공부한 내용 요약 및 정리

- **인증 (Authentication)**
  - 요청을 보낸 사용자가 누구인지 식별하는 과정이며, 인증 자체는 접근을 허용하거나 거부하지 않음
- **권한 (Permission)**
  - 인증된 사용자가 특정 요청을 보낼 자격이 있는지 결정하는 과정
- **HTTP 응답 코드**
  - 401 Unauthorized
    - 유효한 인증 정보가 없어 요청이 실패했음을 의미 (로그인되지 않은 상태)
  - 403 Forbidden
    - 인증은 성공했지만, 해당 요청에 대한 권한이 없음을 의미
- **DRF 토큰 기반 인증**
  - 사용자가 로그인하면, 서버는 고유한 토큰(Token)을 발급
  - 클라이언트(Vue)는 이 토큰을 저장
  - 이후 서버에 데이터를 요청할 때마다, 헤더의 Authorization 필드에 `Token <key>` 형식으로 토큰을 담아 보냄
  - 서버는 이 토큰을 검증하여 사용자를 식별하고 인증
- **dj-rest-auth 라이브러리**
  - DRF에서 회원가입, 로그인 등 인증 관련 API 엔드포인트를 쉽게 구현할 수 있도록 도와주는 라이브러리
  - settings.py에서 `DEFAULT_AUTHENTICATION_CLASSES`를 `TokenAuthentication`으로 설정하여 프로젝트 전반에 토큰 인증을 적용
- **DRF 권한 설정**
  - 전역 설정
    - settings.py의 `DEFAULT_PERMISSION_CLASSES`에서 프로젝트의 기본 권한을 설정
  - View별 설정
    - `@permission_classes` 데코레이터를 사용하여 특정 View 함수에만 다른 권한을 적용
  - 주요 권한 클래스
    - IsAuthenticated: 인증된 사용자에게만 접근을 허용
    - IsAuthenticatedOrReadOnly: 비인증 사용자에게는 읽기만 허용하고, 인증된 사용자에게는 모든 작업을 허용
    - AllowAny: 모든 사용자에게 접근을 허용

### 처음 질문으로 돌아가기

**사용자 인증을 구현할 때, 프론트엔드(Vue)와 백엔드(DRF)는 각각 어떤 역할을 나눠 맡아야 할까요?**

- 백엔드에서의 인증 과정을 이해하고, dj-rest-auth를 활용했습니다.

```python
# '인증된 사용자만 통과'라는 규칙을 설정
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def article_create(request):
    pass
```

- 다음 시간에는 프론트엔드에서의 인증 과정을 살펴보겠습니다.
