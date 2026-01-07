### MongoDB 설치 및 실행 스크립트 (Mac / Homebrew)

1. MongoDB 공식 저장소 추가 <br>
   `brew tap mongodb/brew`

2. MongoDB 커뮤니티 서버 설치 <br>
   `brew install mongodb-community`

3. MongoDB Shell 설치 <br>
   `brew install mongosh`

4. MongoDB Database Tools 설치 (선택) <br>
   `brew install mongodb-database-tools`

5. MongoDB 서버 실행 <br>
   `brew services start mongodb/brew/mongodb-community`

6. MongoDB Shell 접속 <br>
   `mongosh`

7. 설치 확인 <br>
   `brew services list` <br>
   echo "설치 완료. 터미널에서 'mongosh' 명령어로 MongoDB Shell에 접속하세요."

8. MongoDB Shell(mongosh) 종료 <br>
   `exit`

9. MongoDB 서버 종료 <br>
   `brew services stop mongodb/brew/mongodb-community`

10. /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)" Homebrew 설치 명령어입니다. (Homebrew가 설치되어 있지 않다면)
11. brew tap mongodb/brew MongoDB의 공식 패키지 저장소(Tap)를 Homebrew에 추가하는 명령어입니다. (권장)
12. brew update Homebrew의 패키지 목록을 최신 상태로 업데이트합니다. (필수)
13. brew install mongodb-community@8.2 MongoDB Community Edition 버전 8.2를 설치하는 명령어입니다.
