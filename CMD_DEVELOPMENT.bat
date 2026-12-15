@ECHO off

ECHO ----
ECHO 1 - [ dev ]
ECHO 2 - [ build ]
ECHO 3 - [ serve ]
ECHO 4 - [ wrangler-dev ]
ECHO 5 - [ wrangler-deploy-dev ]
ECHO 6 - [ wrangler-deploy-prod ]
ECHO 9 - [ git reset --soft HEAD~1 ]
ECHO 0 - [ upgrade-interactive --latest ]
ECHO ----

SET /P input="ENTER: "

IF %input% == 1 (
    CALL yarn run dev
)

IF %input% == 2 (
    CALL yarn run build
)

IF %input% == 3 (
    CALL yarn run serve
)

IF %input% == 4 (
    CALL yarn run wrangler-dev
)

IF %input% == 5 (
    CALL yarn run wrangler-deploy-dev
)

IF %input% == 6 (
    CALL yarn run wrangler-deploy-prod
)
IF %input% == 9 (
    CALL git reset --soft HEAD~1
)

IF %input% == 0 (
    CALL yarn upgrade-interactive --latest
)

ECHO ----
ECHO FINISHED

PAUSE
