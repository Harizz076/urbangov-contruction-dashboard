FROM postgis/postgis:15-3.4
RUN apt-get update && \
    apt-get install -y postgresql-server-dev-15 build-essential git clang-13 llvm-13 && \
    cd /tmp && \
    git clone --branch v0.5.1 https://github.com/pgvector/pgvector.git && \
    cd pgvector && \
    make && \
    make install && \
    rm -rf /tmp/pgvector && \
    apt-get remove -y build-essential git clang-13 llvm-13 && \
    apt-get autoremove -y && \
    rm -rf /var/lib/apt/lists/*
