# 나전칠기 디지털 전시 - GitHub Pages용

이 폴더는 GitHub Pages에서 정적 웹사이트로 배포할 수 있도록 변환된 완성 프로젝트입니다.

## GitHub에 올리는 방법

1. 새 GitHub 저장소를 만듭니다.
2. ZIP을 풀고 `나전칠기_GitHub_Pages` 폴더 안의 파일을 모두 저장소 최상위에 업로드합니다.
3. GitHub 저장소의 `Settings` → `Pages`로 이동합니다.
4. `Build and deployment`의 `Source`를 `GitHub Actions`로 선택합니다.
5. `Actions` 탭에서 `Deploy GitHub Pages`가 완료될 때까지 기다립니다.

완료 후 주소는 일반적으로 다음 형식입니다.

```text
https://사용자명.github.io/저장소명/
```

## 주의

- ZIP 파일 자체를 저장소에 올리지 말고 반드시 압축을 푼 내부 파일을 업로드하세요.
- `.github/workflows/deploy-pages.yml` 파일이 포함되어 있어야 자동 배포됩니다.
- 저장소 기본 브랜치는 `main`이어야 합니다.
- GitHub 무료 계정에서는 Pages를 사용하려면 저장소를 공개로 설정해야 할 수 있습니다.

## 로컬 실행

Node.js 22 이상을 설치한 뒤 실행합니다.

```bash
npm install
npm run dev
```

## 포함 기능

- 나전경함 공식 3D 데이터
- 실제 유물 이미지와 공식 명칭
- 자개 빛 탐색 인터랙션
- 이미지 휠 확대·축소
- 확대 이미지 드래그 이동
- 배율 조절 및 초기화
- 모바일 반응형 화면
